# Fuente de Cibeles de Ciudad de México

Guía turística educativa independiente y no oficial. La guía de cinco rutas incluye un enlace de afiliado de Viator con aviso de comisión y privacidad. Página en español de México sobre la réplica en Plaza Villa de Madrid, Roma Norte, una guía cercana del MODO y respuesta de error real.

Astro 7.4.13, adaptador Cloudflare 14.4.9, Tailwind 4.3.3 y TypeScript 6.0.3. Node 24.20.0 y pnpm 12.3.4 exactos. Se mantienen los dos archivos de bloqueo y la política de scripts existente.

Comandos: `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`. La configuración del adaptador usa `wrangler.jsonc`; el punto de entrada normaliza los hostnames de este sitio antes de delegar en el adaptador. `wrangler deploy --dry-run` comprueba el artefacto, sin sustituir la verificación del sitio publicado.

Los datos de Maps son una ficha de terceros consultada el 26 de octubre de 2026. No garantizan acceso, seguridad ni funcionamiento de la fuente. La guía no vende entradas ni confirma proveedores de servicios. Fuentes y créditos individuales aparecen en la página.

La página de cinco rutas usa un SVG local sin scripts externos. La portada conserva Google Analytics y el mapa de Google, con explicación visible de privacidad; no tiene un selector de consentimiento propio. El service worker conserva páginas y recursos en la caché del navegador. No se ha añadido servicio meteorológico.

La instalación de referencia usa pnpm 12.3.4 con el bloqueo congelado. La corrección de ws se fija en 8.23.0 mediante `overrides` en `pnpm-workspace.yaml`; el override nativo de npm mantiene compatible el segundo archivo de bloqueo. No se modifican las versiones de los paquetes directos ni la política de scripts.
