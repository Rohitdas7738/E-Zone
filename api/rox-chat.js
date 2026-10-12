const https = require('https');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 200;
    return res.end();
  }

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ error: 'Method Not Allowed' }));
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({
      error: 'GROQ_API_KEY environment variable is not configured in Vercel project settings.'
    }));
  }

  try {
    let clientData = req.body;
    if (typeof clientData === 'string') {
      try { clientData = JSON.parse(clientData); } catch (e) {}
    }
    clientData = clientData || {};

    const payload = JSON.stringify({
      model: clientData.model || 'openai/gpt-oss-120b',
      messages: clientData.messages || [],
      temperature: typeof clientData.temperature === 'number' ? clientData.temperature : 0.6,
      max_tokens: typeof clientData.max_tokens === 'number' ? clientData.max_tokens : 1024
    });

    const options = {
      hostname: 'api.groq.com',
      port: 443,
      path: '/openai/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const groqReq = https.request(options, (groqRes) => {
      let groqData = '';
      groqRes.on('data', chunk => { groqData += chunk; });
      groqRes.on('end', () => {
        res.statusCode = groqRes.statusCode || 200;
        res.setHeader('Content-Type', 'application/json; charset=UTF-8');
        res.end(groqData);
      });
    });

    groqReq.on('error', (err) => {
      console.error('Groq request error:', err);
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Failed to communicate with Groq AI API.' }));
    });

    groqReq.write(payload);
    groqReq.end();
  } catch (err) {
    console.error('API Error:', err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
};
