require("dotenv").config();
const mongoose = require("mongoose");

const Doctor = require("./models/Doctor");
const User = require("./models/User");

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/hospital_management";

async function clearDoctors() {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected");

    // Find all doctors
    const doctors = await Doctor.find({}, "user");

    console.log(`Found ${doctors.length} doctors`);

    // Delete doctor profiles
    await Doctor.deleteMany({});

    // Delete their corresponding User accounts
    const userIds = doctors
      .map((doctor) => doctor.user)
      .filter(Boolean);

    if (userIds.length > 0) {
      const result = await User.deleteMany({
        _id: { $in: userIds },
        role: "doctor",
      });

      console.log(`Deleted ${result.deletedCount} doctor users`);
    }

    console.log("✅ All old doctors deleted successfully");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error deleting doctors:");
    console.error(error);

    await mongoose.disconnect();
    process.exit(1);
  }
}

clearDoctors();