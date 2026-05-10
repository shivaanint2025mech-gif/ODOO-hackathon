import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes";
import tripRoutes from "./routes/trip.routes";
import budgetRoutes from "./routes/budget.routes";
import noteRoutes from "./routes/note.routes";
import packingRoutes from "./routes/packing.routes";
import itineraryRoutes from "./routes/itinerary.routes";
import sharedRoutes from "./routes/shared.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/packing", packingRoutes);
app.use("/api/itinerary", itineraryRoutes);
app.use("/api/shared", sharedRoutes);

app.get("/", (_req, res) => {
  res.send("Traveloop API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});