const request = require('supertest');
const app = require('../src/app');
const { getGreeting } = require('../src/routes/hello.routes');

describe('getGreeting', () => {
  it('returns Good Morning for 5–11', () => {
    expect(getGreeting(5)).toBe('Good Morning');
    expect(getGreeting(11)).toBe('Good Morning');
  });

  it('returns Good Afternoon for 12–16', () => {
    expect(getGreeting(12)).toBe('Good Afternoon');
    expect(getGreeting(16)).toBe('Good Afternoon');
  });

  it('returns Good Evening for 17–20', () => {
    expect(getGreeting(17)).toBe('Good Evening');
    expect(getGreeting(20)).toBe('Good Evening');
  });

  it('returns Good Night for 21–4', () => {
    expect(getGreeting(21)).toBe('Good Night');
    expect(getGreeting(0)).toBe('Good Night');
    expect(getGreeting(4)).toBe('Good Night');
  });
});

describe('GET /hello', () => {
  it('responds with a time-based greeting', async () => {
    const res = await request(app).get('/hello');
    expect(res.status).toBe(200);
    expect(res.body.message).toMatch(/^Hello, (Good Morning|Good Afternoon|Good Evening|Good Night)!$/);
  });

  it('includes name in greeting when provided', async () => {
    const res = await request(app).get('/hello?name=Deepak');
    expect(res.status).toBe(200);
    expect(res.body.message).toMatch(/^Hello, Deepak, (Good Morning|Good Afternoon|Good Evening|Good Night)!$/);
  });

  it('returns 400 for invalid query params', async () => {
    const res = await request(app).get('/hello?name=' + 'a'.repeat(101));
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});
