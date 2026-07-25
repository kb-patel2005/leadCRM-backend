import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import userRoutes from "./routes/userRoutes.js";


dotenv.config();


const app = express();


app.use(
    cors({
        origin: ["http://localhost:5173","https://crmfron.netlify.app"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    })
);


app.use(express.json());


app.use(express.urlencoded({
    extended: true
}));


app.use(cookieParser());


app.use(morgan("dev"));

app.use(
    "/api/auth",
    authRoutes
);


app.use(
    "/api/leads",
    leadRoutes
);


app.use(
    "/api/users",
    userRoutes
);

// Health Check API

app.get("/", (req, res) => {

    res.status(200).json({
        message: "Lead Management API Running"
    });

});




// Global Error Handler

app.use(
    (err, req, res, next) => {


        console.error(err.stack);


        res.status(
            err.statusCode || 500
        )
            .json({

                message:
                    err.message ||
                    "Internal Server Error"

            });


    }
);



export default app;