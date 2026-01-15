const server = require("http").createServer((req, res) => {
  // Create server
  res.end("Hello from your Node.js backend!\n");
});

server.listen(3000, () => {
  //Start server locally on specified port
  console.log(
    `Your NOde.js Be server is accessible via http://localhost:3000/`
  );
});
