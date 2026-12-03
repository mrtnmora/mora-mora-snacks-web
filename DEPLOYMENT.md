# Despliegue de producción

El flujo de GitHub Actions ejecuta las pruebas y la compilación al recibir cambios en `main`. Antes de publicar, comprueba que la rama de producción del proyecto de Cloudflare Pages `mora-mora` sea `main`; si no lo es, detiene el despliegue.

Para habilitarlo:

1. Configure `main` como rama de producción del proyecto `mora-mora`. Al ser un proyecto de carga directa, Cloudflare documenta que este ajuste se realiza mediante la API de Pages: https://developers.cloudflare.com/pages/configuration/branch-build-controls/.
2. En GitHub, abra **Settings → Secrets and variables → Actions** y cree los secretos `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN`. El token debe tener acceso únicamente a la cuenta y los permisos necesarios para consultar y desplegar el proyecto de Pages. No agregue el token a archivos del repositorio.
3. En **Actions**, ejecute **Test and deploy to Cloudflare Pages** desde `main`, o haga un push a `main`.

La publicación se realiza solo después de que las pruebas y la compilación pasan. Revise el resultado en Actions y verifique el dominio público. El proyecto de Cloudflare no está conectado directamente a GitHub, por lo que los pushes requieren este flujo para publicarse.
