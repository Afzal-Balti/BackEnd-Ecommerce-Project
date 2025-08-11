const mongoose = require("mongoose");

const ownerSchema = mongoose.Schema({
  fullname: {
    type: String,
    trim: true,
    minLength: 3,
  },
  email: String,
  password: {
    type: String,
    required: true,
  },

  product: {
    type: Array,
    default: [],
  },

  picture: String,
  gstin: Number,
});

moudule.export = mongoose.model("owner", ownerSchema);
