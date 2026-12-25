import express from "express";
import cors from "cors";

import locationRoutes from "./routes/location.routes.js";

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/locations", locationRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});