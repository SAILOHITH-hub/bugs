const mongoose = require("mongoose");
const Incident = require("../models/Incident");
const Comment = require("../models/Comment");

async function listComments(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid incident ID" });
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: "Incident not found" });
  const comments = await Comment.find({ incident: incident._id }).populate("author", "name role").sort({ createdAt: 1 });
  res.json({ success: true, comments });
}
async function addComment(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid incident ID" });
  const message = req.body.message?.trim();
  if (!message) return res.status(400).json({ success: false, message: "Comment cannot be empty" });
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: "Incident not found" });
  const comment = await Comment.create({ incident: incident._id, author: req.user._id, message });
  await comment.populate("author", "name role");
  res.status(201).json({ success: true, comment });
}
module.exports = { listComments, addComment };
