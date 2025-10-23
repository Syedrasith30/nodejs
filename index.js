import express from 'express'
import dotenv from 'dotenv'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
});

app.get('/login', (req, res) => {
  res.send('Hi this is rasith')
});

dotenv.config({ path: '/custom/path/to/.env'})

app.listen(3000)