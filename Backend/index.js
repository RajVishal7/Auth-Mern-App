'use strict';

const path = require('path');
const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8080;

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());

app.get('/ping', (req, res) => {
    res.send('PONG');
});

if (process.env.NODE_ENV === 'production') {
    const staticDir = path.join(__dirname, '..', 'build');
    const oneYearMs = 31536000000;

    app.use(
        express.static(staticDir, {
            maxAge: oneYearMs,
            etag: true,
            lastModified: true,
            setHeaders(res, assetPath) {
                if (assetPath.endsWith('.html')) {
                    res.setHeader('Cache-Control', 'no-cache');
                } else {
                    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
                }
            },
        })
    );

    app.use((req, res) => {
        res.sendFile(path.join(staticDir, 'index.html'));
    });
}

app.listen(port, () => {
    console.log(`server is running on ${port}`);
});