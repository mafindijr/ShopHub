const express = require('express');
const app = express();
const router = express.Router();

router.get('/:id', (req, res) => {
    res.send('Matched /:id with id = ' + req.params.id);
});

router.get('/featured/list', (req, res) => {
    res.send('Matched /featured/list');
});

router.get('/slug/:slug', (req, res) => {
    res.send('Matched /slug/:slug with slug = ' + req.params.slug);
});

app.use('/products', router);

app.listen(5001, async () => {
    const fetch = require('node-fetch');

    const res1 = await fetch('http://localhost:5001/products/123');
    console.log('/products/123 ->', await res1.text());

    const res2 = await fetch('http://localhost:5001/products/featured/list');
    console.log('/products/featured/list ->', await res2.text());

    const res3 = await fetch('http://localhost:5001/products/slug/my-product');
    console.log('/products/slug/my-product ->', await res3.text());

    process.exit(0);
});
