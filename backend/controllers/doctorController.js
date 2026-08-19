const Doctor = require("../models/Doctor");
const User = require("../models/User");

// Public: list/search all doctors — patients use this to "find doctor"
// Supports ?specialization=Cardiology&name=Smith
exports.getDoctors = async (req, res) => {
  try {
    const { specialization, name } = req.query;
    const filter = {};
    if (specialization) {
      filter.specialization = { $regex: specialization, $options: "i" };
    }

    let query = Doctor.find(filter).populate("user", "name email phone");

    let doctors = await query;

    if (name) {
      const re = new RegExp(name, "i");
      doctors = doctors.filter((d) => re.test(d.user.name));
    }

    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch doctors", error: err.message });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate("user", "name email phone");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch doctor", error: err.message });
  }
};

// Doctor updates their own profile (availability, fee, about, etc.)
exports.updateMyProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user.id });
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });

    const allowed = ["specialization", "qualification", "experienceYears", "fee", "availableDays", "availableTimeSlots", "about"];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) doctor[field] = req.body[field];
    });

    await doctor.save();
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile", error: err.message });
  }
};

// Admin: create a doctor account (creates both User login and Doctor profile)
exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, specialization, qualification, experienceYears, fee, about } = req.body;
    if (!name || !email || !password || !specialization) {
      return res.status(400).json({ message: "Name, email, password and specialization are required" });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password, phone, role: "doctor" });
    const doctor = await Doctor.create({
      user: user._id,
      specialization,
      qualification,
      experienceYears: experienceYears || 0,
      fee: fee || 0,
      about,
    });

    res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, doctor });
  } catch (err) {
    res.status(500).json({ message: "Failed to create doctor", error: err.message });
  }
};

// Admin: delete a doctor (cascades to their login + appointments, handled in route)
exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    const Appointment = require("../models/Appointment");
    await Appointment.deleteMany({ doctor: doctor._id });
    await User.findByIdAndDelete(doctor.user);
    await doctor.deleteOne();

    res.json({ message: "Doctor and related data removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete doctor", error: err.message });
  }
};
