const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect(
  "mongodb+srv://sportsworld009:sportsworld009@sportsworldshop.9krj7vc.mongodb.net/sportsworldshop",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
);

const Bill = mongoose.model("Bill", {
  date: Date,
  items: [Number],
  total: Number
});

// Save bill
app.post("/bills", async (req, res) => {
  try {
    await Bill.create(req.body);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: "Save failed" });
  }
});

// Get bills
app.get("/bills", async (req, res) => {
  const bills = await Bill.find().sort({ date: -1 });
  res.json(bills);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
