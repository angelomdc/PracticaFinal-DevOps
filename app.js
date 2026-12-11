const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Practica Final DevOps</title>
            <style>
                body {
                    background: #0f172a;
                    color: white;
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding-top: 100px;
                }
                h1 { color: #38bdf8; font-size: 48px; }
                p { font-size: 20px; }
            </style>
        </head>
        <body>
            <h1>Hola Mundo!</h1>
            <h2>Practica Final DevOps - ITLA</h2>
            <p>Aplicacion desplegada mediante CI/CD.</p>
            <p>GitHub Actions | Docker | Render</p>
        </body>
        </html>
    `);
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

module.exports = app;
