const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const { connectDB } = require('./config/connDB');

const authRouter = require('./router/authRouter');
const adminRouter = require('./router/adminRouter'); 
require('dotenv').config();

const app = express();


app.use(express.json());


const ips = ['http://127.0.0.1:3000', "http://localhost:3000", "http://127.0.0.1:5500"];
app.use(cors({
    origin: (origin, callback) => {
        try {
            if (!origin || ips.includes(origin)) {
                callback(null, true);
            } else {
                callback("Not allowed by CORS");
            }
        } catch (error) {
            console.log(error);
        }
    },
    credentials: true
}));


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60,
        httpOnly: true,
        secure: false
    }
}));


connectDB();


app.use('/auth', authRouter);     
app.use('/admin', adminRouter);   


app.get('/', (req, res) => {
    res.json({ message: "API running..." });
});


mongoose.connection.once('connected', () => {
    console.log("MongoDB connected...");
    app.listen(process.env.PORT, () => console.log(`Server running on http://127.0.0.1:${process.env.PORT}`));
});

mongoose.connection.on('error', (err) => {
    console.log("MongoDB connection error:", err);
});