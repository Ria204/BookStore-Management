import express from "express";
import router from "./app/routes/index.js";
import notFoundHandler from "./app/middlewares/notFoundHandeler.js";
import globalErrorHandler from "./app/middlewares/globalErrorHandeler.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cookieParser());

//Middlewares
app.use(express.json({limit : "10mb"}));
app.use(express.urlencoded({extended:true, limit:"10mb"}));

//Middleware for calling the routes
app.use("/", router);

//Catch-all route for handling 404 errors
app.use(notFoundHandler); //we are using the notFoundHandler middleware to handle the 404 errors, which means that if a route is not found in our application, then the notFoundHandler middleware will be called, and it will return a 404 error with the message 'Route Not Found'. This is a catch-all route that will handle all the requests that do not match any of the defined routes in our application. It is important to place this middleware after all the defined routes, so that it can catch all the requests that do not match any of the defined routes.

// Global error handling middleware
app.use(globalErrorHandler);

export default app;


