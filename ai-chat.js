// Netlify Function - AI Chat Proxy
// This proxies HTTPS requests to HTTP backend

exports.handler = async (event, context) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { message, history } = JSON.parse(event.body);

    // Call backend API
    const response = await fetch('http://77.237.245.189:3000/api/ai-chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message, history })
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
    console.error('Proxy error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: 'AI service unavailable'
      })
    };
  }
};
