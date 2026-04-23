import express from 'express';
import mongoose from "mongoose";
import cors from "cors";
import config from "./configuration/config.js";
import postRoutes from "./routes/post.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import userAccountRoutes from "./routes/userAccount.routes.js";
import authentication from "./middlewares/authentication.middleware.js";
import {createAdmin} from "./configuration/initAdmin.js";
import authorizationRouter from "./routes/authorization.routes.js";

const app = express();

app.use(cors({
    origin: ['http://localhost:8000', 'http://localhost:8080'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']
}));

app.use(express.json());

app.use(authentication);
app.use(authorizationRouter);

app.use('/forum', postRoutes);
app.use('/account', userAccountRoutes);

app.use(errorHandler)

const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri, config.mongodb.db);
        await createAdmin();
        console.log("Connected to MongoDB");
    } catch (e) {
        console.log('Failed connecting to MongoDB: ', e);
    }
}

async function startServer() {
    await connectDB();
    app.listen(config.port, () => console.log(`Server running on port ${config.port}. Press Ctrl+C to quit.`));
}

startServer();