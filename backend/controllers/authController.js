const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Doctor = require("../models/Doctor");

// ==========================================
// CREATE JWT
// ==========================================
const signToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

// ==========================================
// REGISTER
// PATIENT + DOCTOR
// ==========================================
exports.register = async (req, res) => {
  try {
    console.log("======================================");
    console.log("REGISTER API CALLED");
    console.log("REQUEST BODY:", req.body);
    console.log("======================================");

    const {
      name,
      email,
      password,
      phone,
      role,
      specialization,
      qualification,
      experienceYears,
      fee,
      about,
    } = req.body;

    // ==========================================
    // REQUIRED FIELDS
    // ==========================================
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // ==========================================
    // CLEAN INPUT
    // ==========================================
    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanPhone = phone ? String(phone).trim() : "";

    // ==========================================
    // EMAIL VALIDATION
    // ==========================================
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    // ==========================================
    // PASSWORD VALIDATION
    // ==========================================
    if (String(password).length < 6) {
      return res.status(400).json({
        message: "Password must contain at least 6 characters",
      });
    }

    // ==========================================
    // PHONE VALIDATION
    // ==========================================
    if (cleanPhone && !/^[0-9]{10}$/.test(cleanPhone)) {
      return res.status(400).json({
        message: "Phone number must contain exactly 10 digits",
      });
    }

    // ==========================================
    // ROLE
    // ==========================================
    const userRole = role === "doctor" ? "doctor" : "patient";

    // ==========================================
    // CHECK EMAIL
    // ==========================================
    console.log("EMAIL RECEIVED:", email);
    console.log("NORMALIZED EMAIL:", cleanEmail);

    const existingUser = await User.findOne({
      email: cleanEmail,
    });

    console.log(
      "EXISTING USER:",
      existingUser
        ? {
            id: existingUser._id,
            email: existingUser.email,
            role: existingUser.role,
          }
        : "NONE"
    );

    if (existingUser) {
      return res.status(409).json({
        message: "This email is already registered",
      });
    }

    // ==========================================
    // CREATE USER
    // ==========================================
    const user = await User.create({
      name: cleanName,
      email: cleanEmail,
      password,
      phone: cleanPhone,
      role: userRole,
    });

    console.log("USER CREATED:", user._id);

    // ==========================================
    // DOCTOR PROFILE
    // ==========================================
    if (userRole === "doctor") {
      if (!specialization || !qualification) {
        await User.findByIdAndDelete(user._id);

        return res.status(400).json({
          message:
            "Specialization and qualification are required for doctor registration",
        });
      }

      try {
        await Doctor.create({
          user: user._id,
          specialization: String(specialization).trim(),
          qualification: String(qualification).trim(),
          experienceYears: Number(experienceYears) || 0,
          fee: Number(fee) || 0,
          about: about ? String(about).trim() : "",
        });

        console.log("DOCTOR PROFILE CREATED");
      } catch (doctorError) {
        console.error("DOCTOR PROFILE ERROR:", doctorError);

        // Remove User if Doctor creation fails
        await User.findByIdAndDelete(user._id);

        return res.status(500).json({
          message: "Doctor profile creation failed",
          error: doctorError.message,
        });
      }
    }

    // ==========================================
    // JWT
    // ==========================================
    const token = signToken(user);

    // ==========================================
    // SUCCESS
    // ==========================================
    return res.status(201).json({
      message: "Registration successful",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("======================================");
    console.error("REGISTER ERROR");
    console.error("MESSAGE:", error.message);
    console.error("CODE:", error.code);
    console.error("KEY VALUE:", error.keyValue);
    console.error("KEY PATTERN:", error.keyPattern);
    console.error("======================================");

    // ==========================================
    // MONGODB DUPLICATE KEY
    // ==========================================
    if (error.code === 11000) {
      const duplicateField = error.keyPattern
        ? Object.keys(error.keyPattern)[0]
        : null;

      if (duplicateField === "email") {
        return res.status(409).json({
          message: "This email is already registered",
        });
      }

      if (duplicateField === "phone") {
        return res.status(409).json({
          message: "This phone number is already registered",
        });
      }

      return res.status(409).json({
        message: `Duplicate value found for ${duplicateField || "a unique field"}`,
        duplicateValue: error.keyValue || null,
      });
    }

    // ==========================================
    // OTHER ERRORS
    // ==========================================
    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

// ==========================================
// LOGIN
// ==========================================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    const user = await User.findOne({
      email: cleanEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await user.comparePassword(password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = signToken(user);

    return res.status(200).json({
      message: "Login successful",

      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

// ==========================================
// CURRENT USER
// ==========================================
exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("ME ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch profile",
      error: error.message,
    });
  }
};