const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    
    res.end(`
<!DOCTYPE html>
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
        <h1>My Journey ❤️</h1>
        <p>
            I was born in a small village where access to education was very limited.
            Life was challenging, and opportunities were rare.
        </p>
        <p>
            Unfortunately, because of difficult circumstances and the influence of others,
            my path was not easy. But despite this, I found the strength to learn and
            eventually joined a boarding school.
        </p>
    </div>
</body>
</html>
    `);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});