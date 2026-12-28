import { Outlet, useLocation } from "react-router-dom";
import Heading from "./Heading";

const AppLayout = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#172820]">
      {pathname !== "/" && <Heading />}
      <Outlet />
    </div>
  );
};

export default AppLayout;
