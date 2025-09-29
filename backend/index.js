const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./database/db");
require("dotenv").config();
const productRoute = require("./route/productRoute")
const paymentRoute = require("./route/paymentRoute");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();


app.use("/api",productRoute);
app.use("/",paymentRoute)


const PORT = process.env.PORT || 7777;

app.listen(PORT,()=> console.log(`Server is running on ${PORT}`));