const express = require('express')
const app = express()
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()

const connection = require('./config/db')

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))
app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const userRouter = require('./routes/userRoute')
app.use('/api', userRouter)

const authRouter = require('./routes/authRoute')
app.use('/api', authRouter)

const PORT = process.env.PORT || 3000
const HOST = '127.0.0.1'

app.listen(PORT, HOST, ()=>{
    console.log(`http://${HOST}:${PORT}`)
})