import React, { useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Dashboard from "../views/dashboard/dashboard";
import { useDispatch, useSelector } from "react-redux";

const MainLayout = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

//   useEffect(() => {
//     console.log(
//       "MainLayout mounted",
//       user,
//       localStorage.getItem("access_token")
//     );
//     if (!localStorage.getItem("access_token")) {
//       navigate("/login");
//     }
//   }, [user]);
  return (
    <div className="bg-white flex flex-row gap-4 h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col w-full h-full overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="*" element={<Dashboard />} />
        </Routes>
      </div>
    </div>
  );
};

export default MainLayout;
