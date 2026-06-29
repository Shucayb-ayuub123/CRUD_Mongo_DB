import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import route from "./routes/userRoute.js"

const app = express()
app.use(cors())
app.use(express.json())
dotenv.config()

app.use("/api" , route)

const PORT = process.env.PORT || 7000
const MONGOURL = process.env.MONGO_URL

mongoose.connect(MONGOURL).then(() => {

    console.log("connected successfully ")
    app.listen(PORT, () => console.log("server is running"))
}).catch(erorr => console.log(erorr))