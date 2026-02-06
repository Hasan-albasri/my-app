const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });

  res.end(`
    <html>
      <head>
        <title>My Story</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f6f8;
            padding: 40px;
            line-height: 1.6;
          }
          .card {
            max-width: 800px;
            margin: auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          h1 {
            color: #2c3e50;
          }
          h2 {
            color: #16a085;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>My Journey 🚀</h1>

          <p>
            I was born in a small village where access to education was very limited.
            Life was challenging, and opportunities were rare.
          </p>

          <p>
            Unfortunately, because of difficult circumstances and the influence of others,
            my path was not easy. But despite this, I found the strength to learn and
            eventually joined a boarding school.
          </p>

          <p>
            Through hard work and determination, I scored high in the Ethiopian National Examination.
            This achievement changed my life.
          </p>

          <h2>Today 🌟</h2>

          <p>
            I am now an <strong>AI and IT Department student</strong> at
            <strong>Shaggar Institute of Technology</strong>.
            I am building my future with technology, discipline, and hope.
          </p>

          <p><em>This page is powered by Node.js.</em></p>
        </div>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});

