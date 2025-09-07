import React from "react";
import { ToastContainer } from "react-toastify";
import UserForm from "./components/UserForm";

const App = () => {
  return (
    <div className="min-h-screen bg-black/90 flex flex-col items-center justify-center p-6">
      <h1 className="text-xl md:text-3xl  text-gray-100 mb-6 drop-shadow-lg font-bold">
        Mern User Registration Form
      </h1>
      <UserForm />
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default App;
