import express from 'express'
import 'dotenv/config'
import DBConnect from './database/db.js';
import userRoute from './routes/userRoutes.js'
import productRoute from './routes/productRoutes.js'
import cartRoute from './routes/cartRoutes.js'
import cors from 'cors'

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/user', userRoute)
app.use('/api/v1/product', productRoute)
app.use('/api/v1/cart', cartRoute)

// http://localhost:8000/api/v1/user/register

app.listen(PORT, () => {
    DBConnect()
    console.log(`app is runing on port: ${PORT}`)
})