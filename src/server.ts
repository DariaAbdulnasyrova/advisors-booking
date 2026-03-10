import express from "express";
import apiRoutes from "./routes/index";

const app = express();
app.use(express.json());

app.use("/api", apiRoutes);

app.listen(4000, () => console.log("Server running on http://localhost:4000"));
