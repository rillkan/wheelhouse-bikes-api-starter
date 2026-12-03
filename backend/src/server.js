import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { initDb } from './init.js'
import bikesRouter from './routes/bikes.js'
import rentalsRouter from './routes/rentals.js'

const app = express()
app.use(cors())
app.use(express.json())

// One log line for every request: method, url and status code.
app.use((req, res, next) => {
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode}`))
  next()
})

app.get('/', (req, res) => res.json({ app: 'Wheelhouse Bikes API', ok: true }))
app.use('/bikes', bikesRouter)
app.use('/rentals', rentalsRouter)

const PORT = process.env.PORT || 3000
await initDb()
app.listen(PORT, () => console.log(`API listening on port ${PORT}`))
