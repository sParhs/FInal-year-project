const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Disaster Preparedness API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const disasterRoutes = require("./routes/disasterRoutes");
app.use("/api/disasters", disasterRoutes);
const aidRoutes = require("./routes/aidRoutes");
app.use("/api/aid", aidRoutes);

