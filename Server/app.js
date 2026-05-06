const express = require('express');
const app = express();

const dotenv = require('dotenv');
dotenv.config();

const connectMogo = require('./db/connection');
connectMogo();

const router = require('./routers/routers');
const authRouter = require('./routers/authRouters');
const notificationRouter = require('./routers/notificationRouters');

// parse JSON and urlencoded request bodies before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);
app.use(authRouter);
app.use(notificationRouter);

app.listen(process.env.PORT, () => {
    console.log(`The SERVER is RUNNING at http://localhost:${process.env.PORT}`);
});

