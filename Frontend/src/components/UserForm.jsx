
import React, { useState } from "react";
import { toast } from "react-toastify";
import { registerUser } from "../services/Api";
import { motion } from "framer-motion";

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    profilePhoto: null,
    preview: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profilePhoto") {
      const file = files[0];
      setFormData({
        ...formData,
        profilePhoto: file,
        preview: URL.createObjectURL(file),
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("age", formData.age);
      data.append("profilePhoto", formData.profilePhoto);

      await registerUser(data);

      toast.success("User Registered Successfully!");
      setFormData({
        name: "",
        email: "",
        age: "",
        profilePhoto: null,
        preview: null,
      });
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white/90 to-indigo-50 shadow-2xl rounded-2xl p-8 w-full max-w-lg flex flex-col gap-5 border border-gray-200 backdrop-blur-md"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
        ✨ Register New User
      </h2>
      <p className="text-center text-gray-500 mb-4">
        Fill in your details to get started
      </p>

    
      <div>
        <label className="font-medium text-gray-700">Full Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter your full name"
          className="mt-1 p-3 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />
      </div>

      <div>
        <label className="font-medium text-gray-700">Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="example@email.com"
          className="mt-1 p-3 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />
      </div>

    
      <div>
        <label className="font-medium text-gray-700">Age</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          placeholder="Enter your age"
          className="mt-1 p-3 w-full border rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none transition"
        />
      </div>

   
      <div>
        <label className="font-medium text-gray-700">Profile Photo</label>
        <input
          type="file"
          name="profilePhoto"
          accept="image/*"
          onChange={handleChange}
          required
          className="mt-1 p-2 w-full border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition cursor-pointer"
        />
      </div>

   
      {formData.preview && (
        <motion.div
          className="flex flex-col items-center gap-2 mt-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={formData.preview}
            alt="Preview"
            className="w-28 h-28 object-cover rounded-full border-4 border-indigo-300 shadow-md"
          />
          <span className="text-gray-600 text-sm">Profile Preview</span>
        </motion.div>
      )}

     
      <motion.button
        type="submit"
        className="mt-6 bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-indigo-700 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
         Register
      </motion.button>
    </motion.form>
  );
};

export default UserForm;
