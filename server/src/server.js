import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
dotenv.config({ path: resolve(projectRoot, ".env") });

const { default: paymentRoutes } = await import("./routes/paymentRoutes.js");
const { default: connectDatabase } = await import("./config/database.js");

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = new Set([
  "http://localhost:1234",
  "https://namaste-react-nine-sand.vercel.app",
  ...(process.env.FRONTEND_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean),
]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }
      return callback(new Error("Origin is not allowed by CORS."));
    },
  }),
);
app.use("/api/payments/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use("/api/payments", paymentRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

const start = async () => {
  await connectDatabase();
  app.listen(port, () =>
    console.log(`Payment API listening on http://localhost:${port}`),
  );
};

start().catch((error) => {
  console.error("Could not start the API:", error.message);
  process.exit(1);
});
