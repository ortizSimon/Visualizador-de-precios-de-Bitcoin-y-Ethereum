# Visualizador de precios de Bitcoin y Ethereum (CoinGecko)

## Contexto

El usuario quiere un visualizador simple en Node.js que consulte la API pública de CoinGecko para obtener el precio actual de Bitcoin y Ethereum en USD, junto con la variación de precio en las últimas 24 horas, y que muestre el resultado en una tabla en la terminal. El directorio de trabajo estaba completamente vacío — no había `package.json`, `node_modules` ni archivos previos, así que se construye desde cero.

## Enfoque

- **Sin dependencias externas**: Node.js 18+ trae `fetch` nativo (global), así que no hace falta instalar `axios` ni `node-fetch`.
- **Tabla nativa**: se usará `console.table()` (incorporado en Node.js) — no se instalará `cli-table3` ni otros paquetes de tabla.
- **Endpoint de CoinGecko**: se usará el endpoint público `simple/price`, que en una sola llamada da el precio y el cambio porcentual de 24h:
  ```
  https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true
  ```
  Esto evita tener que combinar dos endpoints o calcular el cambio manualmente.

## Archivos a crear

1. **`package.json`** (mínimo, sin dependencias)
   - `"type": "commonjs"` (por defecto), `"main": "index.js"`, script `"start": "node index.js"`.
   - No se necesitan dependencias porque se usa `fetch` nativo.

2. **`index.js`**
   - Hace `fetch` al endpoint de CoinGecko indicado arriba.
   - Verifica que la respuesta HTTP sea exitosa (maneja el caso de error de red o de API, con un mensaje claro por consola).
   - Extrae de la respuesta JSON: `usd` y `usd_24h_change` para `bitcoin` y `ethereum`.
   - Construye un arreglo de objetos, por ejemplo:
     ```js
     [
       { Moneda: 'Bitcoin (BTC)', 'Precio (USD)': '$xx,xxx.xx', 'Cambio 24h (%)': '+x.xx%' },
       { Moneda: 'Ethereum (ETH)', 'Precio (USD)': '$x,xxx.xx', 'Cambio 24h (%)': '-x.xx%' },
     ]
     ```
   - Formatea el precio con separadores de miles y 2 decimales (`toLocaleString`), y el cambio porcentual con signo `+`/`-` y 2 decimales.
   - Imprime el resultado con `console.table(datos)`.

## Verificación

- Ejecutar `node index.js` desde la carpeta del proyecto (no requiere `npm install` al no tener dependencias).
- Confirmar que la tabla impresa en consola muestra correctamente Bitcoin y Ethereum, con precio en USD y cambio de 24h con signo correcto.
- Si CoinGecko devuelve un error (p. ej. rate limit 429), confirmar que el script muestra un mensaje de error entendible en vez de fallar con una traza críptica.
