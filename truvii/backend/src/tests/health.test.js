const request = require('supertest');
const { createApp } = require('../app');

describe('health endpoint', () => {
  it('returns ok', async () => {
    const fakeIo = { to: () => ({ emit: () => {} }) };
    const res = await request(createApp(fakeIo)).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
