module.exports = {
  sleep: (ms) => new Promise(resolve => setTimeout(resolve, ms)),
  retry: async (fn, times = 3, delay = 1000) => {
    for (let i = 0; i < times; i++) {
      try { return await fn(); } catch (e) { if (i === times - 1) throw e; await sleep(delay); }
    }
  },
  parallel: (tasks, limit = 5) => {
    return new Promise((resolve) => {
      const results = [];
      let running = 0, idx = 0;
      const next = () => {
        while (running < limit && idx < tasks.length) {
          const i = idx++;
          running++;
          tasks[i]().then(res => { results[i] = res; running--; next(); });
        }
        if (running === 0 && idx >= tasks.length) resolve(results);
      };
      next();
    });
  },
  sequence: (tasks) => tasks.reduce((p, task) => p.then(() => task()), Promise.resolve()),
  map: async (arr, fn) => Promise.all(arr.map(fn)),
  filter: async (arr, fn) => {
    const results = await Promise.all(arr.map(fn));
    return arr.filter((_, i) => results[i]);
  }
};
