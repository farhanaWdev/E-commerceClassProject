const mongoose = require("mongoose");
const { Schema } = mongoose;

const categorySchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },

  status: {
    type: String,
    enum: ["active", "deactive", "reject"],
    default: "deactive",
  },

  owner: {
    type: Schema.Types.ObjectId,
    ref: "AllUser",
  },
  
  subCategory: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
    },
  ],
});

module.exports = mongoose.model("category", categorySchema);
