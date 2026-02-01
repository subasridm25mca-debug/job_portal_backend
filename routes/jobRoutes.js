const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const {
  createJob,
  getJobs,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const router = express.Router();

router.post("/create", verifyToken, createJob);
router.get("/", getJobs);
router.put("/update/:id", verifyToken, updateJob);
router.delete("/delete/:id", verifyToken, deleteJob);

module.exports = router;

