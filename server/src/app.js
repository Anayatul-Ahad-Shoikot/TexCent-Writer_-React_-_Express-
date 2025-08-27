import express from 'express'
import baseRoute from './routes/base.route.js'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/', baseRoute)

export default app