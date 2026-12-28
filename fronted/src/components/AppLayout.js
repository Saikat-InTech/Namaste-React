import { Outlet } from "react-router-dom";
import Heading from "./Heading";

const AppLayout = () => (
  <div className="min-h-screen bg-[#fbf9f4] text-[#172820]">
    <Heading />
    <Outlet />
  </div>
);

export default AppLayout;
