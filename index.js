const COINGECKO_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true';

function formatPrice(value) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatChange(value) {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

async function main() {
  let response;
  try {
    response = await fetch(COINGECKO_URL);
  } catch (err) {
    console.error('No se pudo conectar con CoinGecko. Revisa tu conexión a internet.');
    console.error(err.message);
    process.exit(1);
  }

  if (!response.ok) {
    console.error(`Error al consultar CoinGecko: ${response.status} ${response.statusText}`);
    process.exit(1);
  }

  const data = await response.json();

  const tabla = [
    {
      Moneda: 'Bitcoin (BTC)',
      'Precio (USD)': formatPrice(data.bitcoin.usd),
      'Cambio 24h (%)': formatChange(data.bitcoin.usd_24h_change),
    },
    {
      Moneda: 'Ethereum (ETH)',
      'Precio (USD)': formatPrice(data.ethereum.usd),
      'Cambio 24h (%)': formatChange(data.ethereum.usd_24h_change),
    },
  ];

  console.log('\nPrecios de criptomonedas (fuente: CoinGecko)\n');
  console.table(tabla);
}

main();
