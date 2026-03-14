import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import userRoute from "./routes/user.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import courseRoute from "./routes/course.route.js";
import mediaRoute from "./routes/media.route.js";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))

//api
app.use("/api/media", mediaRoute)
app.use("/api/user", userRoute);
app.use("/api/course", courseRoute);

app.get("/", (_, res) => {
  res.send("API is running...");
});

app.get("/home", (_, res) => {
  res.status(200).json({ message: "Welcome to the home page" });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
