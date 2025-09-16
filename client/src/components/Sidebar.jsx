import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  Home,
  Users,
  User,
  Milk,
  Quote,
  Scroll,
  PackageOpen,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="p-5 py-10 h-screen flex flex-col items-center justify-between">
      <img src="logo.png" className="w-15" />
      <nav className="h-80 flex flex-col justify-between">
        <Link
          to="/home"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <Home className="text-blue-900" />
        </Link>
        <Link
          to="/teams"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <Users className="text-blue-900" />
        </Link>
        <Link
          to="/sample"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <Milk className="text-blue-900" />
        </Link>
        <Link
          to="/quotation"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <Quote className="text-blue-900" />
        </Link>
        <Link
          to="/po"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <Scroll className="text-blue-900" />
        </Link>
        <Link
          to="/stock"
          className="w-10 h-10 flex rounded-full items-center justify-center hover:bg-blue-300/50"
        >
          <PackageOpen className="text-blue-900" />
        </Link>
      </nav>
      <div className="w-15 h-15 flex justify-center items-center rounded-full bg-blue-100">
        <User size={35} className="text-blue-900" />
      </div>
    </div>
  );
};

export default Sidebar;
