import http from 'http';

const testApi = async () => {
  const makeRequest = (method, endpoint, body = null, token = null) => {
    return new Promise((resolve, reject) => {
      const options = {
        method,
        hostname: 'localhost',
        port: 5000,
        path: `/api${endpoint}`,
        headers: { 'Content-Type': 'application/json' },
      };
      if (token) options.headers['Authorization'] = `Bearer ${token}`;

      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          try { resolve({ statusCode: res.statusCode, body: JSON.parse(data) }); } 
          catch (e) { resolve({ statusCode: res.statusCode, body: data }); }
        });
      });
      req.on('error', (e) => reject(e));
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  };

  try {
    const randomUser = `testuser_${Date.now()}`;
    const registerRes = await makeRequest('POST', '/auth/register', {
      username: randomUser,
      email: `${randomUser}@example.com`,
      password: 'password123'
    });
    const token = registerRes.body.data?.token;

    const gRes = await makeRequest('GET', '/goals', null, token);
    console.log('GET /goals:', gRes.statusCode, gRes.body.success ? 'Success' : gRes.body);

    const wRes = await makeRequest('GET', '/wins', null, token);
    console.log('GET /wins:', wRes.statusCode, wRes.body.success ? 'Success' : wRes.body);

  } catch (error) {
    console.error('Test script error:', error);
  }
};
testApi();
