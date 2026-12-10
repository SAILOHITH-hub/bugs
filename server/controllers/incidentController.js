const mongoose = require("mongoose");
const Incident = require("../models/Incident");
const Comment = require("../models/Comment");

const populate = (query) => query.populate("reporter", "name email").populate("assignee", "name email");

async function list(req, res) {
  const { status, severity, search } = req.query;
  const filter = {};
  if (status && ["open", "in_progress", "resolved"].includes(status)) filter.status = status;
  if (severity && ["low", "medium", "high", "critical"].includes(severity)) filter.severity = severity;
  if (search) filter.$or = [
    { title: { $regex: search, $options: "i" } },
    { description: { $regex: search, $options: "i" } }
  ];
  const incidents = await populate(Incident.find(filter).sort({ updatedAt: -1 }));
  res.json({ success: true, incidents });
}

async function create(req, res) {
  const { title, description, severity = "medium", assignee } = req.body;
  if (!title?.trim() || !description?.trim()) return res.status(400).json({ success: false, message: "Title and description are required" });
  if (!["low", "medium", "high", "critical"].includes(severity)) return res.status(400).json({ success: false, message: "Invalid severity" });
  let assigneeId = null;
  if (assignee) {
    if (!mongoose.isValidObjectId(assignee)) return res.status(400).json({ success: false, message: "Invalid assignee" });
    const User = require("../models/User");
    const person = await User.findOne({ _id: assignee, role: "assignee" });
    if (!person) return res.status(400).json({ success: false, message: "Selected assignee does not exist" });
    assigneeId = person._id;
  }
  const incident = await Incident.create({ title: title.trim(), description: description.trim(), severity, reporter: req.user._id, assignee: assigneeId });
  res.status(201).json({ success: true, incident: await populate(Incident.findById(incident._id)) });
}

async function getOne(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid incident ID" });
  const incident = await populate(Incident.findById(req.params.id));
  if (!incident) return res.status(404).json({ success: false, message: "Incident not found" });
  res.json({ success: true, incident });
}

async function update(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid incident ID" });
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: "Incident not found" });
  const isReporterOwner = String(incident.reporter) === String(req.user._id);
  const isAssigned = incident.assignee && String(incident.assignee) === String(req.user._id);
  const { status, severity, assignee } = req.body;

  // Reporters may assign/reassign their own incidents. Only the assigned
  // assignee may change workflow status or severity.
  if (assignee !== undefined && !isReporterOwner) {
    return res.status(403).json({ success: false, message: "Only the reporter can assign this incident" });
  }
  if ((status !== undefined || severity !== undefined) && !(req.user.role === "assignee" && isAssigned)) {
    return res.status(403).json({ success: false, message: "Only the assigned assignee can update status or severity" });
  }
  if (!isReporterOwner && !(req.user.role === "assignee" && isAssigned)) {
    return res.status(403).json({ success: false, message: "You cannot update this incident" });
  }

  if (status !== undefined) {
    if (!["open", "in_progress", "resolved"].includes(status)) return res.status(400).json({ success: false, message: "Invalid status" });
    incident.status = status;
  }
  if (severity !== undefined) {
    if (!["low", "medium", "high", "critical"].includes(severity)) return res.status(400).json({ success: false, message: "Invalid severity" });
    incident.severity = severity;
  }
  if (assignee !== undefined) {
    if (assignee === null || assignee === "") incident.assignee = null;
    else {
      if (!mongoose.isValidObjectId(assignee)) return res.status(400).json({ success: false, message: "Invalid assignee" });
      const User = require("../models/User");
      const person = await User.findOne({ _id: assignee, role: "assignee" });
      if (!person) return res.status(400).json({ success: false, message: "Selected assignee does not exist" });
      incident.assignee = person._id;
    }
  }
  await incident.save();
  res.json({ success: true, incident: await populate(Incident.findById(incident._id)) });
}

async function remove(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid incident ID" });
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ success: false, message: "Incident not found" });
  const owner = String(incident.reporter) === String(req.user._id);
  const assigned = incident.assignee && String(incident.assignee) === String(req.user._id);
  if (!owner && !(req.user.role === "assignee" && assigned)) return res.status(403).json({ success: false, message: "Not allowed to delete this incident" });
  await Comment.deleteMany({ incident: incident._id });
  await incident.deleteOne();
  res.json({ success: true, message: "Incident deleted" });
}

module.exports = { list, create, getOne, update, remove };
