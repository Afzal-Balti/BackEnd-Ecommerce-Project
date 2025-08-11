const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: String,
  password: {
    type: String,
    required: true,
  },
  card: {
    type: Array,
    default: [],
  },
  isadmin: Boolean,
  order: {
    type: Array,
    default: [],
  },
  contact: Number,
  picture: String,
});

moudule.export = mongoose.model("user", userSchema);
