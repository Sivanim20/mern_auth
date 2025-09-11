import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoutes.js"
import userRouter from "./routes/userRoutes.js";
import path from "path";

const app = express();
const port = process.env.PORT || 4000 
connectDB();

const __dirname = path.resolve()


app.use(express.json());
app.use(cookieParser());

if(process.env.NODE_ENV !== "production"){
app.use(
    cors({
        origin:process.env.FRONTEND_URL , credentials: true
    })
);
}
//API endpoints
app.get('/', (req, res)=> res.send("API working"));
app.use('/api/auth', authRouter)
app.use('/api/user', userRouter)

if(process.env.NODE_ENV === "production"){
app.use(express.static(path.join(__dirname,"../client/dist")))

app.get("*", (req,res) => {
res.sendFile(path.join(__dirname, "../client","dist", "index.html"));
});
}

app.listen(port, ()=> console.log(`Server started on PORT :${port}`));