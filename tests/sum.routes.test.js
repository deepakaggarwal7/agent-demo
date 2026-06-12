const request = require('supertest');
const app = require('../src/app');

describe('POST /sum', () => {
  it('returns the sum of two positive integers', async () => {
    const res = await request(app).post('/sum').send({ a: 3, b: 4 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 7 });
  });

  it('handles negative numbers', async () => {
    const res = await request(app).post('/sum').send({ a: -5, b: 3 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: -2 });
  });

  it('handles floating point numbers', async () => {
    const res = await request(app).post('/sum').send({ a: 1.5, b: 2.5 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 4 });
  });

  it('handles zeros', async () => {
    const res = await request(app).post('/sum').send({ a: 0, b: 0 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('returns 400 when a is missing', async () => {
    const res = await request(app).post('/sum').send({ b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/"a" is required/);
  });

  it('returns 400 when b is missing', async () => {
    const res = await request(app).post('/sum').send({ a: 3 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/"b" is required/);
  });

  it('returns 400 when body is empty', async () => {
    const res = await request(app).post('/sum').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when a is a non-numeric string', async () => {
    const res = await request(app).post('/sum').send({ a: 'foo', b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when a is null', async () => {
    const res = await request(app).post('/sum').send({ a: null, b: 4 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns 400 when unknown fields are present', async () => {
    const res = await request(app).post('/sum').send({ a: 1, b: 2, c: 3 });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
