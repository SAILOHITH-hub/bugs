const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  incident: { type: mongoose.Schema.Types.ObjectId, ref: "Incident", required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true, trim: true, maxlength: 2000 }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);
