import home from './index.html';

const port = 3000;

Bun.serve({
  port: port,
  routes: {
    "/": home,
  },
});

console.log(`Server running on http://localhost:${port}`);
