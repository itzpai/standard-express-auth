import { uploadFile } from "../utils/cloudinary.js";
import { User } from "../models/user.js";
import fs from "fs";

export const registerController = async (req, res) => {
  const { username, email, password } = req.body;

  if ([username, email, password].some((field) => field?.trim() === "")) {
    return res.status(400).json({ message: "All fields are  required." });
  }

  const profile_picture_path = req.files.profile_picture[0].path;
  const cover_picture_path = req.files.cover_picture[0].path;

  try {
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      res.status(400).json({ message: "Username or Email already exists." });
      throw new Error("Username or Email already exists.");
    }

    let profile_picture = "";
    let cover_picture = "";

    if (profile_picture_path && cover_picture_path) {
      profile_picture = await uploadFile(profile_picture_path);
      cover_picture = await uploadFile(cover_picture_path);
    }

    const user = await User.create({
      username,
      email,
      password,
      profile_picture,
      cover_picture,
    });

    const CreatedUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );

    if (!CreatedUser) {
      res.status(500).json({
        message: "User registration failed. Please try again later.",
      });
    }

    return res.status(201).json({
      message: "User registered successfully.",
      user: CreatedUser,
    });
  } catch (error) {
    console.log(error);
    fs.unlinkSync(profile_picture_path);
    fs.unlinkSync(cover_picture_path);
  }
};
