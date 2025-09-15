import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import imeiRouter from './routes/imei.js'

dotenv.config()
const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(morgan('combined'))

const limiter = rateLimit({ windowMs: 60_000, max: 60 })
app.use(limiter)


app.use('/api/imei', imeiRouter)


const port = process.env.PORT || 3333
app.listen(port, () => console.log(`Server up on ${port}`))