const express = require("express");
const cookieParser = require("cookie-parser");
const router = require("./Router/foodRouter");
const cors = require('cors')
const userRouter = require("./Router/userRouter");

const app = express()

app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:5174',
    credentials: true
}))

app.use("/uploads", express.static("uploads"));

//food Router
app.use("/api/auth",router);

//user Router
app.use("/api/auth", userRouter);

module.exports = app;