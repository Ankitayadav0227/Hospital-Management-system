const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Patient books an appointment with a doctor
exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, timeSlot, reason } = req.body;
    if (!doctorId || !date || !timeSlot) {
      return res.status(400).json({ message: "doctorId, date and timeSlot are required" });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor: doctorId,
      date,
      timeSlot,
      reason,
    });

    res.status(201).json(appointment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "That time slot is already booked. Please choose another." });
    }
    res.status(500).json({ message: "Failed to book appointment", error: err.message });
  }
};

// Patient: view their own appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patient: req.user.id })
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } })
      .sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments", error: err.message });
  }
};

// Doctor: view appointments booked with them
exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user.id });
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });

    const appointments = await Appointment.find({ doctor: doctor._id })
      .populate("patient", "name email phone")
      .sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments", error: err.message });
  }
};

// Admin: view all appointments
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate({ path: "doctor", populate: { path: "user", select: "name email" } })
      .sort({ date: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments", error: err.message });
  }
};

// Patient cancels their own appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.patient.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not your appointment" });
    }
    appointment.status = "cancelled";
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel appointment", error: err.message });
  }
};

// Doctor updates status: confirm / complete / cancel their own appointments
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["confirmed", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: `status must be one of: ${allowed.join(", ")}` });
    }

    const doctor = await Doctor.findOne({ user: req.user.id });
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.doctor.toString() !== doctor._id.toString()) {
      return res.status(403).json({ message: "Not your appointment" });
    }

    appointment.status = status;
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: "Failed to update appointment", error: err.message });
  }
};

// Doctor adds a prescription to a completed/confirmed appointment
exports.addPrescription = async (req, res) => {
  try {
    const { notes, medicines } = req.body;
    const doctor = await Doctor.findOne({ user: req.user.id });
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.doctor.toString() !== doctor._id.toString()) {
      return res.status(403).json({ message: "Not your appointment" });
    }

    appointment.prescription = {
      notes: notes || "",
      medicines: medicines || [],
      issuedAt: new Date(),
    };
    if (appointment.status !== "completed") appointment.status = "completed";
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: "Failed to add prescription", error: err.message });
  }
};
