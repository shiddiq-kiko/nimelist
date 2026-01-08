const request = require('supertest');
const app = require('../app');

describe('Health Check', () => {
  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/unknown');
    expect(res.statusCode).toEqual(404);
  });

  it('should have a register route', async () => {
    const res = await request(app).post('/register').send({});
    // Should fail with validation error, but proves route exists
    expect(res.statusCode).not.toEqual(404);
  });
});
