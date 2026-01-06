const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");

dotenv.config();
connectDB();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
app.use("/api/products", require("./routes/productroutes.js"));
app.use("/api/blogs", require("./routes/blogroutes.js"));
app.use("/api/contact", require("./routes/contactroutes.js"));

// test route
app.get("/", (req, res) => {
  res.send("Beauty Glow Backend is running");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});