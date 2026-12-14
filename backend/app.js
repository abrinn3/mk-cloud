require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const taskRoutes = require("./routes/taskRoutes");

app.use(
  cors({
    origin: [
      "https://mk-cloud-uzkk-two.vercel.app",
      "http://localhost:5173",
      "http://localhost:3000",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use("/tasks", taskRoutes);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Task Management API");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan pada port ${PORT}`);
});
