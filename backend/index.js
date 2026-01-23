require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const PORT = process.env.PORT || 3004;
const uri = process.env.MONGO_URL;

const app = express();

/* ✅ MIDDLEWARES (VERY IMPORTANT) */
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

/* ✅ TEST ROUTE */
app.get("/ping", (req, res) => {
  res.send("pong");
});

/* ✅ ROUTES */
app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/newOrder", async (req, res) => {
  try {
    const newOrder = new OrdersModel(req.body);
    await newOrder.save();
    res.send("Order saved!");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ✅ CONNECT DB FIRST, THEN START SERVER */
mongoose
  .connect(uri)
  .then(() => {
    console.log("DB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err.message);
  });
