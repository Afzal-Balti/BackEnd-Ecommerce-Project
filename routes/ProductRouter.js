const express = require("express");
const productRouter = express.Router();

productRouter.get("/", (req, res) => {
  res.send("productRouter is working now ---------- ");
});

module.exports = productRouter;