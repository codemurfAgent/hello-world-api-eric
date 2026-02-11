const request = require('supertest');
const app = require('../server');

describe('Hello World API', () => {
  test('GET /api/hello returns Hello World message', async () => {
    const response = await request(app)
      .get('/api/hello')
      .expect(200);
    
    expect(response.body).toHaveProperty('message', 'Hello World!');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('version', '1.0.0');
  });

  test('GET / returns API info', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);
    
    expect(response.body).toHaveProperty('message', 'Hello World API');
    expect(response.body).toHaveProperty('endpoints');
    expect(response.body.endpoints).toContain('/api/hello');
  });

  test('GET /health returns health status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body).toHaveProperty('status', 'OK');
    expect(response.body).toHaveProperty('timestamp');
    expect(response.body).toHaveProperty('uptime');
  });
});