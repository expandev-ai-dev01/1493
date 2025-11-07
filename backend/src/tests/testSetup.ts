/**
 * @summary Global test setup
 * @description Configuration and setup for test environment
 */

beforeAll(() => {
  process.env.NODE_ENV = 'test';
});

afterAll(() => {
  // Cleanup logic
});
