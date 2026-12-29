const express = require('express');
const app = express();

// Quand quelqu'un ouvre l'adresse, on répond ceci
app.get('/', (req, res) => res.send('Mon API marche !'));

app.listen(process.env.PORT || 3000);
