const express = require("express");
const router = express.Router();
const {
  getDoctors,
  getDoctorById,
  updateMyProfile,
  createDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");
const { verifyToken, checkRole } = require("../middleware/auth");

// Public — patients (or anyone) can browse/search doctors
router.get("/", getDoctors);
router.get("/:id", getDoctorById);

// Doctor manages own profile
router.put("/me/profile", verifyToken, checkRole("doctor"), updateMyProfile);

// Admin manages doctor accounts
router.post("/", verifyToken, checkRole("admin"), createDoctor);
router.delete("/:id", verifyToken, checkRole("admin"), deleteDoctor);

module.exports = router;
