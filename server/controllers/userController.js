const User = require("../models/User");
async function listAssignees(_req, res) {
  const users = await User.find({ role: "assignee" }).select("name email").sort({ name: 1 });
  res.json({ success: true, users });
}
module.exports = { listAssignees };
