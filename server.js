const express = require('express');
const app = express();
app.use(express.json());

app.post('/confirm', (req, res) => {
    console.log('Активация:', req.body);
    res.json({status: "ok", signature: "test_signature_123"});
});

app.post('/hunt', (req, res) => {
    console.log('Поиск:', req.body);
    res.json({status: "ok", result: "Тестовые данные по запросу: " + req.body.query});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('API запущен!'));