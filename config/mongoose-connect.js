const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.1:27017/EcommerceDB")
  .then(() => {
    console.log("Connected to MongoDB successfully");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

module.exports = mongoose.connect;
