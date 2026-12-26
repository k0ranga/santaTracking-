import express from "express";
import cors from "cors";

import locationRoutes from "./routes/location.routes.js";
import timezoneRoutes from "./routes/timezone.routes.js";
const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());
const currentTime = Date.now();
console.log("asdasd",currentTime);
app.use("/api/locations", locationRoutes);
app.use("/api/route", timezoneRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});