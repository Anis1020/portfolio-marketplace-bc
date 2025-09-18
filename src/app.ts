import express from "express";
import cors from "cors";
import router from "./app/routers";

const app = express();

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use("/api/v1", router);
//will come global error

//will come not found route

export default app;
