const Privacy = () => {
  return (
    <div className="container-page section-pad pt-28 lg:pt-36">
      <article className="mx-auto max-w-3xl">
        <h1 className="mb-2 text-3xl font-bold font-poppins text-gray-900 dark:text-white md:text-4xl">
          Aviso de Privacidad
        </h1>
        <p className="mb-8 text-sm text-gray-500 dark:text-gray-400">
          Última actualización: 23 de diciembre de 2026
        </p>

        <div className="space-y-6 text-gray-600 leading-relaxed dark:text-gray-300">
          <p>
            Central de Aluminios del Valle (en adelante, “el responsable”), con domicilio en
            Cra. 5 # 32-33, Barrio El Porvenir, Cali, Valle del Cauca, Colombia, es responsable del
            tratamiento de sus datos personales conforme a la Ley 1581 de 2012 y al Decreto
            1377 de 2013 de Colombia.
          </p>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              1. Datos que recolectamos
            </h2>
            <p>
              A través del formulario de contacto, el canal de WhatsApp y las llamadas recolectamos
              únicamente los datos que usted nos comparte voluntariamente: nombre, empresa (si aplica),
              correo electrónico, número de teléfono, ciudad y el detalle de su solicitud. No solicitamos
              datos sensibles (salud, biometría, origen racial o ideología).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              2. Finalidad del tratamiento
            </h2>
            <p>
              Sus datos se utilizan para: (i) responder consultas y solicitudes de cotización;
              (ii) dar información sobre productos, servicios y proyectos; y (iii) mantener la
              comunicación derivada de su solicitud. Si no desea recibir comunicaciones
              comerciales, puede indicarlo en cualquier momento escribiéndonos.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              3. Autorización
            </h2>
            <p>
              Al enviar el formulario de contacto usted autoriza expresamente el tratamiento de
              sus datos personales para las finalidades descritas en este aviso. Puede negar o
              revocar su autorización en cualquier momento, sin efectos retroactivos.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              4. Derechos del titular (Ley 1581 de 2012)
            </h2>
            <p>Como titular de datos personales usted tiene derecho a:</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>Conocer, acceder y rectificar sus datos personales.</li>
              <li>Solicitar la supresión de sus datos cuando proceda.</li>
              <li>Revocar la autorización otorgada para su tratamiento.</li>
              <li>Presentar reclamos ante la Superintendencia de Industria y Comercio (SIDC).</li>
            </ul>
            <p className="mt-2">
              Para ejercer cualquiera de estos derechos, contáctenos en
              centraldealuminioscyg@gmail.com o al +57 301 3318155, indicando su nombre y la
              solicitud.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              5. Conservación y seguridad
            </h2>
            <p>
              Sus datos se conservan mientras se atienda su solicitud y durante los plazos
              exigidos por la ley. Aplicamos medidas técnicas y administrativas razonables
              para protegerlos contra acceso, uso o divulgación no autorizados.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              6. Cookies y almacenamiento local
            </h2>
            <p>
              Este sitio no utiliza cookies publicitarias ni de terceros. Solo guarda en su
              navegador la preferencia de tema (claro/oscuro) en almacenamiento local; no se
              comparte con terceros.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              7. Cambios a este aviso
            </h2>
            <p>
              Podremos actualizar este aviso para reflejar cambios normativos u operativos. La
              versión vigente siempre estará publicada en esta página con su fecha de
              actualización.
            </p>
          </section>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Este documento es informativo y no constituye asesoría legal; su alcance final
            debe ser revisado por un abogado antes de publicarse.
          </p>
        </div>
      </article>
    </div>
  );
};

export default Privacy;
