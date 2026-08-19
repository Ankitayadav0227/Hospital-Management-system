const express = require("express");
const router = express.Router();
const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  getAllAppointments,
  cancelAppointment,
  updateAppointmentStatus,
  addPrescription,
} = require("../controllers/appointmentController");
const { verifyToken, checkRole } = require("../middleware/auth");

// Patient
router.post("/", verifyToken, checkRole("patient"), bookAppointment);
router.get("/mine", verifyToken, checkRole("patient"), getMyAppointments);
router.patch("/:id/cancel", verifyToken, checkRole("patient"), cancelAppointment);

// Doctor
router.get("/doctor", verifyToken, checkRole("doctor"), getDoctorAppointments);
router.patch("/:id/status", verifyToken, checkRole("doctor"), updateAppointmentStatus);
router.patch("/:id/prescription", verifyToken, checkRole("doctor"), addPrescription);

// Admin
router.get("/", verifyToken, checkRole("admin"), getAllAppointments);

module.exports = router;
