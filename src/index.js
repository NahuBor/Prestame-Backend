const express = require('express');

const app = express()

const PORT = '3000'

const HOST = '127.0.0.1'

app.get('/', (req, res) => {
    res.status(200).send("Bienvenido a Prestame - Api Rest!")
})

app.listen(PORT, HOST, () => {
    console.log(`Servidor corriendo en http://${HOST}:${PORT}`)
})