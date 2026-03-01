const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

//  PRIMERO LAS RUTAS
app.use('/api/genres', require('./routes/genre.routes'));
app.use('/api/directors', require('./routes/director.routes'));
app.use('/api/producers', require('./routes/producer.routes'));
app.use('/api/movies', require('./routes/movie.routes'));
app.get('/', (req, res) => {
    res.send('API Media funcionando correctamente');
});

module.exports = app;