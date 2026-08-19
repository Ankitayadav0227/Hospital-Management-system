const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: String, required: true }, // "2026-08-15"
    timeSlot: { type: String, required: true }, // "09:30"
    reason: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    prescription: {
      notes: { type: String, trim: true },
      medicines: [{ type: String }],
      issuedAt: { type: Date },
    },
  },
  { timestamps: true }
);

// Prevent double-booking the same doctor/date/timeSlot (unless cancelled)
appointmentSchema.index(
  { doctor: 1, date: 1, timeSlot: 1 },
  {
    unique: true,
    partialFilterExpression: { status: { $in: ["pending", "confirmed"] } },
  }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
