#!/usr/bin/env python3
"""Genera src/modules/inventory/infrastructure/inventoryData.ts desde el XLSX de inventario.

Uso:  python3 scripts/extract_inventory.py   (o: npm run data:inventory)

Fuente: el archivo `docs/INVENTARIO <año>.xlsx` más reciente (hoy 2025), hoja
`INVENTARIO`, columnas A (nombre) y C (INV ACTUAL), filas 4+.

Reglas:
  - Se omiten filas sin nombre o con cantidad no numérica (#REF!, vacías).
  - Se omiten encabezados de sección (SISTEMA 744, TUBULARES, …) que no son
    productos, incluidas variantes con año (`SISTEMA 5020`, `SISTEMA 3831`).
  - Duplicados por nombre normalizado: gana la primera aparición.
  - Cantidades negativas (errores de captura en la hoja) se recortan a 0.
  - El corte (`INVENTORY_PERIOD`) se toma del nombre del archivo.
"""

from __future__ import annotations

import pathlib
import re
import sys

try:
    import openpyxl
except ImportError:
    sys.exit("Falta openpyxl: pip install openpyxl")

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = ROOT / "src" / "modules" / "inventory" / "infrastructure" / "inventoryData.ts"

SHEET = "INVENTARIO"
FIRST_DATA_ROW = 4  # filas 1-3 = encabezados

SECTION_HEADERS = {
    "TUBULARES",
    "CANALES",
    "ANGULOS",
    "ÁNGULOS",
    "VARIOS",
    "ACCESORIOS",
    "CHAPA",
    "SEGURO",
    "PISAVIDRIO",
    "EMPAQUE",
}
SECTION_PATTERN = re.compile(r"^(SISTEMA|LINEA|LÍNEA)\s+\d", re.IGNORECASE)


def find_source() -> tuple[pathlib.Path, str]:
    """Localiza el INVENTARIO <año>.xlsx más reciente en docs/."""
    candidates = list(DOCS.glob("INVENTARIO*.xlsx"))
    if not candidates:
        sys.exit(f"No se encuentra INVENTARIO*.xlsx en {DOCS}")

    def score(path: pathlib.Path) -> tuple[int, float]:
        match = re.search(r"(\d{4})", path.stem)
        return (int(match.group(1)) if match else 0, path.stat().st_mtime)

    source = max(candidates, key=score)
    match = re.search(r"(\d{4})", source.stem)
    period = match.group(1) if match else "actual"
    return source, period


def is_section_header(name: str) -> bool:
    upper = name.strip().upper()
    return upper in SECTION_HEADERS or bool(SECTION_PATTERN.match(upper))


def extract(xlsx: pathlib.Path) -> tuple[list[tuple[int, str, int]], dict[str, int]]:
    wb = openpyxl.load_workbook(xlsx, read_only=True, data_only=True)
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
        if is_section_header(name):
            stats["headers"] += 1
            continue
        key = " ".join(name.upper().split())
        if key in seen:
            stats["dups"] += 1
            continue
        seen.add(key)
        qty = int(raw_qty)
        if qty < 0:
            stats["clamped"] += 1
            qty = 0
        items.append((excel_row, name, qty))

    wb.close()
    return items, stats


def to_ts(items: list[tuple[int, str, int]], stats: dict[str, int], period: str) -> str:
    lines = [
        f"// GENERADO por scripts/extract_inventory.py desde docs/INVENTARIO {period}.xlsx — NO editar a mano.",
        "// Regenerar: npm run data:inventory",
        f"// Filas: {len(items)} | encabezados omitidos: {stats['headers']} | duplicados: {stats['dups']} |",
        f"// negativos recortados a 0: {stats['clamped']} | filas no numéricas omitidas: {stats['skipped']}",
        "",
        "import type { InventoryItem } from '../domain/inventory';",
        "",
        f"/** Año/corte de los datos de inventario (tomado del archivo fuente). */",
        f"export const INVENTORY_PERIOD = '{period}';",
        "",
        f"/** Fecha de corte del periodo (para ordenar/deduplicar el snapshot). */",
        f"export const INVENTORY_SNAPSHOT_DATE = '{period}-12-31';",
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
    xlsx, period = find_source()
    items, stats = extract(xlsx)
    OUT.write_text(to_ts(items, stats, period), encoding="utf-8")
    print(f"OK → {OUT.relative_to(ROOT)}: {len(items)} productos (corte {period})")
    print(f"   fuente={xlsx.name} encabezados={stats['headers']} duplicados={stats['dups']} "
          f"clamp-negativos={stats['clamped']} omitidas={stats['skipped']}")


if __name__ == "__main__":
    main()
