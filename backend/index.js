// Create a server 

// const express = require("express"); // common js 

import express from "express"; // type module
import dotenv from "dotenv"; // type module
import databaseConnection from "./utils/database";

databaseConnection();

dotenv.config({
  path:".env"
});

const app = express();


app.listen(process.env.port,()=>{
  console.log(`server listen at port ${process.env.port}`);
});


