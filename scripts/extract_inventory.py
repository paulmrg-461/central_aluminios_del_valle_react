#!/usr/bin/env python3
"""Genera src/modules/inventory/infrastructure/inventoryData.ts desde docs/INVENTARIO.xlsx.

Uso:  python3 scripts/extract_inventory.py   (o: npm run data:inventory)

Fuente: hoja INVENTARIO, columnas A (nombre) y C (INV ACTUAL), filas 4+.
Reglas:
  - Se omiten filas sin nombre o con cantidad no numérica (#REF!, vacías).
  - Se omiten encabezados de sección (SISTEMA 744, TUBULARES, …) que no son productos.
  - Duplicados por nombre normalizado: gana la primera aparición.
  - Cantidades negativas (errores de captura en la hoja) se recortan a 0.

Requiere: python3 con openpyxl (pip install openpyxl).
"""

from __future__ import annotations

import datetime as dt
import pathlib
import sys

try:
    import openpyxl
except ImportError:
    sys.exit("Falta openpyxl: pip install openpyxl")

ROOT = pathlib.Path(__file__).resolve().parent.parent
XLSX = ROOT / "docs" / "INVENTARIO.xlsx"
OUT = ROOT / "src" / "modules" / "inventory" / "infrastructure" / "inventoryData.ts"

SHEET = "INVENTARIO"
FIRST_DATA_ROW = 4  # filas 1-3 = encabezados

SECTION_HEADERS = {
    "SISTEMA 744",
    "TUBULARES",
    "CANALES",
    "SISTEMA 4215",
    "SISTEMA 8025",
    "SISTEMA 7038",
    "ANGULOS",
    "VARIOS",
    "SISTEMA 3831",
    "ACCESORIOS",
}


def extract() -> tuple[list[tuple[int, str, int]], dict[str, int]]:
    wb = openpyxl.load_workbook(XLSX, read_only=True, data_only=True)
    ws = wb[SHEET]
    items: list[tuple[int, str, int]] = []
    stats = {"headers": 0, "dups": 0, "clamped": 0, "skipped": 0}
    seen: set[str] = set()

    for offset, row in enumerate(ws.iter_rows(min_row=FIRST_DATA_ROW, values_only=True)):
        excel_row = FIRST_DATA_ROW + offset
        raw_name, raw_qty = row[0], row[2] if len(row) > 2 else None
        name = str(raw_name).strip() if raw_name is not None else ""
        if not name or not isinstance(raw_qty, (int, float)):
            stats["skipped"] += 1
            continue
        if name in SECTION_HEADERS:
            stats["headers"] += 1
            continue
        if name in seen:
            stats["dups"] += 1
            continue
        seen.add(name)
        qty = int(raw_qty)
        if qty < 0:
            stats["clamped"] += 1
            qty = 0
        items.append((excel_row, name, qty))

    wb.close()
    return items, stats


def to_ts(items: list[tuple[int, str, int]], stats: dict[str, int]) -> str:
    mtime = dt.datetime.fromtimestamp(XLSX.stat().st_mtime, tz=dt.timezone.utc)
    snapshot_date = mtime.date().isoformat()
    lines = [
        "// GENERADO por scripts/extract_inventory.py desde docs/INVENTARIO.xlsx — NO editar a mano.",
        "// Regenerar: npm run data:inventory",
        f"// Filas: {len(items)} | encabezados omitidos: {stats['headers']} | duplicados: {stats['dups']} |",
        f"// negativos recortados a 0: {stats['clamped']} | filas no numéricas omitidas: {stats['skipped']}",
        "",
        "import type { InventoryItem } from '../domain/inventory';",
        "",
        f"/** Fecha (UTC) de última modificación del XLSX fuente: {snapshot_date} */",
        f"export const INVENTORY_SNAPSHOT_DATE = '{snapshot_date}';",
        "",
        "export const INVENTORY_SNAPSHOT_ITEMS: readonly InventoryItem[] = [",
    ]
    for row, name, qty in items:
        escaped = name.replace("\\", "\\\\").replace("'", "\\'")
        lines.append(f"  {{ name: '{escaped}', quantity: {qty}, row: {row} }},")
    lines.append("];")
    lines.append("")
    return "\n".join(lines)


def main() -> None:
    if not XLSX.exists():
        sys.exit(f"No se encuentra {XLSX}")
    items, stats = extract()
    OUT.write_text(to_ts(items, stats), encoding="utf-8")
    print(f"OK → {OUT.relative_to(ROOT)}: {len(items)} productos")
    print(f"   encabezados={stats['headers']} duplicados={stats['dups']} "
          f"clamp-negativos={stats['clamped']} omitidas={stats['skipped']}")


if __name__ == "__main__":
    main()
