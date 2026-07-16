// Netlify Function - Stock API Proxy
// Proxies stock requests from HTTPS to HTTP backend

exports.handler = async (event, context) => {
  try {
    // Call backend stock API
    const response = await fetch('http://77.237.245.189:3000/api/stock', {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Backend API error');
    }

    const data = await response.json();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify(data)
    };

  } catch (error) {
    console.error('Stock proxy error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: 'Stock service unavailable'
      })
    };
  }
};
