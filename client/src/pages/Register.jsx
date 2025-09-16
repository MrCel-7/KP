import { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setMsg(data.message || data.error);
  };

  return (
    <div className="w-full h-screen flex overflow-hidden">
      <div className="w-full flex flex-col h-screen items-center justify-center rounded-r-4xl bg-blue-900">
        <div className="flex flex-col mb-20 items-center">
          <div className="border-2 w-30 mb-5 border-white"></div>
          <h1 className="text-5xl text-white font-bold font-telegraf">
            ADMIN LOGIN
          </h1>
          <div className="border-2 w-60 mt-5 border-white"></div>
        </div>
        <div className="w-full text-white ml-30  flex flex-col">
          <p className="text-xl">Username:</p>
          <input
            type="text"
            className="text-xl p-2 border-b-3 border-white mr-50"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <p className="text-xl mt-10">Email:</p>
          <input
            type="email"
            className="text-xl p-2 border-b-3 border-white mr-50"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <p className="text-xl mt-10">Password:</p>
          <input
            type="password"
            className="text-xl p-2 border-b-3 border-white mr-50"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button
            className="bg-transparent border-2 w-fit p-2 px-6 rounded-xl mt-15 cursor-pointer hover:bg-white hover:text-blue-900 font-bold border-white"
            onClick={handleSubmit}
          >
            Submit
          </button>
          {msg && <p className="mt-2 text-xl text-center">{msg}</p>}
        </div>
      </div>
      <div className="w-full h-screen flex justify-center items-center">
        <img src="logo-pas.png" className="w-130" />
      </div>
    </div>
  );
};

export default Register;
