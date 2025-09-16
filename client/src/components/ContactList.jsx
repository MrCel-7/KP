import { useEffect, useState } from "react";

const ContactList = () => {
  const [active, setActive] = useState(null);

  const contacts = [
    { id: 1, name: "Anita", phone: "081234567890" },
    { id: 2, name: "Vivi", phone: "088293823842" },
    { id: 3, name: "Erna", phone: "081282823923" },
    { id: 4, name: "Dinda", phone: "081288920000" },
    { id: 5, name: "Imas", phone: "081261723822" },
    { id: 6, name: "Santo", phone: "081266371832" },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActive(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="h-screen bg-gradient-to-r text-blue-900 gradient-main py-7 px-5 rounded-xl shadow-xl">
      <div className="w-70">
        <h1 className="text-2xl font-bold ml-4">CONTACTS</h1>
        <div className="border-blue-900 border-1 mt-5"></div>
      </div>
      <ul className="w-full">
        {contacts.map((c) => (
          <li
            key={c.id}
            onClick={() => setActive(c.id)}
            className={`p-3 rounded-xl cursor-pointer transition ${
              active === c.id
                ? "bg-purple-200 text-blue-900 shadow-md"
                : "bg-transparent border-b-1 text-blue-900 border-blue-900 hover:bg-blue-100 hover:text-blue-900"
            }`}
          >
            <p className="font-semibold">{c.name}</p>
            <p className="text-sm">{c.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
