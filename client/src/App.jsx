import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ContactList from "./components/ContactList";
import ProfilePicture from "./components/ProfilePicture";

const App = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };
  return (
    <div className="w-full h-screen flex">
      <Sidebar />
      <ContactList />
      <ProfilePicture userId={1} />
    </div>
  );
};

export default App;
