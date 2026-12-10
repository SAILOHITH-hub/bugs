const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { listAssignees } = require("../controllers/userController");
router.get("/assignees", protect, listAssignees);
module.exports = router;
