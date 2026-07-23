import { Outlet } from "react-router-dom";
import Sidebar from "../Admin/Sidebar";

const AdminLayout = () => {
  return (
    <div className="container-fluid">
      <div className="d-flex">
        <Sidebar />

        <div className="flex-grow-1 p-4 bg-light min-vh-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
