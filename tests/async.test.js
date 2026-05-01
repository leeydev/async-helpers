const { sleep, retry, parallel, sequence, map } = require('./src/index.js');

test('sleep delays execution', async () => {
  const start = Date.now();
  await sleep(100);
  expect(Date.now() - start).toBeGreaterThanOrEqual(90);
});

test('retry succeeds after failures', async () => {
  let count = 0;
  const fn = jest.fn(() => count++ < 2 ? Promise.reject('fail') : Promise.resolve('success'));
  const result = await retry(fn, 3, 10);
  expect(result).toBe('success');
  expect(fn).toHaveBeenCalledTimes(3);
});

test('map processes array asynchronously', async () => {
  const result = await map([1, 2, 3], async (n) => n * 2);
  expect(result).toEqual([2, 4, 6]);
});
