const express = require("express");
const { use } = require("react");
const userRouter = express.Router();

userRouter.get("/", (req, res) => {
  res.send("UserRouter is working now");
});

module.exports = userRouter;
