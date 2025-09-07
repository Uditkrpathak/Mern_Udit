import User from "../models/userModel.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email) {
      return res
        .status(400)
        .json({ success: false, 
                message: "Name and email are required." });
    }

    let profilePhotoPath = null;
    if (req.file) {
      const base = process.env.BASE_URL || "";
      profilePhotoPath = base
        ? `${base}/${req.file.path.replace("\\\\", "/")}`
        : req.file.path;
    }

    const user = new User({
      name,
      email,
      age: age ? Number(age) : undefined,
      profilePhoto: profilePhotoPath,
    });

    const savedUser = await user.save();
    res.status(201).json({ success: true, user: savedUser });
  } catch (err) {
    console.error("Error in registerUser:", err);
    res.status(500).json({
      success: false,
      message: "Server error while registering user.",
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: users.length, users });
  } catch (err) {
    console.error("Error in getUsers:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error while fetching users." });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }
    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("Error in getUserById:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error " });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    res
      .status(200)
      .json({ success: true, message: "User deleted successfully." });
  } catch (err) {
    console.error("Error in deleteUser:", err);
    res
      .status(500)
      .json({ success: false, message: "Server error while deleting user." });
  }
};