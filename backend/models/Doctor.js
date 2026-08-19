const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    specialization: {
      type: String,
      required: true,
      trim: true,
    },

    qualification: {
      type: String,
      trim: true,
    },

    experienceYears: {
      type: Number,
      default: 0,
    },

    fee: {
      type: Number,
      default: 0,
    },

    availableDays: [
      {
        type: String,
      },
    ],

    availableTimeSlots: [
      {
        type: String,
      },
    ],

    about: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Doctor", doctorSchema);