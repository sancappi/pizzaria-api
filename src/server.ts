import express, { Express } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import router from "./routes/routes.js";
import mongoose from "mongoose";
import multer from "multer";

dotenv.config();
 
const mongo = process.env.URL_DB as string;
mongoose.connect(mongo);
const URL = process.env.URL as string;

const app: Express = express();
const port = 5000;
app.use(cors({
    origin: URL,
    credentials: true
}));

app.use(helmet());
app.use(cookieParser());
app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({extended: true}));

app.use(router);

app.listen(port);