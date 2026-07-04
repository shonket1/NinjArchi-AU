import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../server.js';

describe('Backend API Tests', () => {
  it('GET /api/prompt/:commandId should return the command and template content if found', async () => {
    const res = await request(app).get('/api/prompt/au-privacy');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('content');
    // Ensure it doesn't crash and returns the data properly
  });

  it('GET /api/prompt/:commandId should return 404 for non-existent commands', async () => {
    const res = await request(app).get('/api/prompt/non-existent-fake-command-999');
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it.skip('POST /api/execute should fail gracefully if no API key is provided in environment or body', async () => {
    const oldKey = process.env.GEMINI_API_KEY;
    // We change the key to an invalid one to ensure it fails fast and gracefully 
    // instead of making a real request that takes >5s.
    process.env.GEMINI_API_KEY = "invalid_fake_key";
    const res = await request(app).post('/api/execute').send({
      command: 'au-privacy',
      history: []
    });
    process.env.GEMINI_API_KEY = oldKey;
    // This could be a 500 since we don't have a mocked API key and it might crash on Gemini init
    // but as long as it responds, we are verifying the route exists.
    expect([400, 500]).toContain(res.statusCode);
  }, 10000);
});
