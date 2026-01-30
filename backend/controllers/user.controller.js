import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, password, role } = req.body;
    if (!fullName || !email || !phoneNumber || !password || !role) {
      return res
        .status(400)
        .json({ message: "Some field is missing", success: false });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(400)
        .json({ message: "User already exists", success: false });
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const createUser = await User.create({
      fullName,
      email,
      phoneNumber,
      password: hashpassword,
      role,
    });
    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: createUser,
    });
  } catch (error) {
    return res.status(401).json({ message: "There is some error" });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Some field is missing",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found",
        success: false,
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    if (role !== user.role) {
      return res.status(400).json({
        message: "Account does not exist with this role",
        success: false,
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    console.log("Token",token)
    const safeUser = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
      })
      .json({
        message: `Welcome back ${user.fullName}`,
        user: safeUser,
        token: token,
        success: true,
      });
  } catch (error) {
    console.error("LOGIN ERROR", error);
    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

export const logout = async (req, res) => {
  try {
    return res
      .status(200)
      .cookie("token", "", { maxAge: 0 })
      .json({ message: "User logged out successfully" });
      console.log("token",token);
  } catch (error) {
    return res.status(400).json({ error });
  }
};
// export const updateProfile = async (req, res) => {
//   try {
//     const { fullName, email, phoneNumber, bio, skills } = req.body;
//     const userId = req.id;

//     let skillsArr;
//     if (skills) {
//       skillsArr = skills.split(",").map(s => s.trim());
//     }

//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(400).json({ message: "User not found", success: false });
//     }

//     if (fullName) user.fullName = fullName;
//     if (email) user.email = email;
//     if (phoneNumber) user.phoneNumber = phoneNumber;
//     if (bio) user.profile.bio = bio;
//     if (skills) user.profile.skills = skillsArr;

//     await user.save();

//     const responseUser = {
//       fullName: user.fullName,
//       email: user.email,
//       phoneNumber: user.phoneNumber,
//       bio: user.profile.bio,
//       skills: user.profile.skills,
//     };

//     return res.status(200).json({
//       message: "User updated successfully",
//       user: responseUser,
//       success: true,
//     });

//   } catch (error) {
//     return res.status(500).json({ error: error.message });
//   }
// };

