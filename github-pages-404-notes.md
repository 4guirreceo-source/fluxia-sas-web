# Diagnóstico del 404 en GitHub Pages

La URL pública `https://4guirreceo-source.github.io/fluxia-sas-web/` entrega el `index.html` correcto y la API de Pages reporta esa misma dirección. Sin embargo, al ejecutar la aplicación, el router de React recibe la ruta `/fluxia-sas-web/` y cae en la vista 404 porque la aplicación solo reconoce `/`.

La corrección debe configurar el router con la base `import.meta.env.BASE_URL` para que `/fluxia-sas-web/` se interprete como la ruta raíz de la aplicación. El build y los recursos ya usan correctamente `/fluxia-sas-web/assets/...`.
