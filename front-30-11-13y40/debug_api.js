import axios from 'axios';

const API_URL = 'https://kkdvynaw9g.execute-api.us-east-1.amazonaws.com';

async function testApi() {
  try {
    const username = `chef_debug_${Date.now()}`;
    
    console.log(`1. Registering ${username}...`);
    try {
      await axios.post(`${API_URL}/auth/register`, {
        username: username,
        email: `${username}@test.com`,
        password: 'Password123!',
        name: 'Debug Chef',
        phone: '123456789',
        address: 'Debug Address'
      });
      console.log('Registration Successful.');
    } catch (regError) {
      console.log('Registration failed (might exist):', regError.message);
    }

    console.log('2. Attempting Login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      username: username,
      password: 'Password123!'
    });
    
    const { token } = loginRes.data;
    console.log('Login Successful. Token received.');

    console.log('3. Fetching Orders...');
    const ordersRes = await axios.get(`${API_URL}/dashboard/pedidos`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('Orders Response Status:', ordersRes.status);
    console.log('Orders Data:', JSON.stringify(ordersRes.data, null, 2));

  } catch (error) {
    console.error('API Error:', error.response ? {
      status: error.response.status,
      data: error.response.data
    } : error.message);
  }
}

testApi();
