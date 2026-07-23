import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [categories, setCategories] = useState([]);

  const linkClass = ({ isActive }) =>
    `nav-link text-white ${isActive ? "bg-secondary rounded" : ""}`;

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/categories/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: "230px" }}>
      <h5 className="text-center">Admin Panel</h5>

      <hr />

      <ul className="nav flex-column gap-1">
        <li className="nav-item">
          <NavLink to="/admin/dashboard" end className={linkClass}>
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item dropdown">
          <span
            className="nav-link dropdown-toggle text-white"
            role="button"
            data-bs-toggle="dropdown">
            Home Page
          </span>

          <ul className="dropdown-menu dropdown-menu-dark">
            <li>
              <NavLink className="dropdown-item" to="/admin/home/banner">
                Banner
              </NavLink>
            </li>

            <li>
              <NavLink className="dropdown-item" to="/admin/home/category">
                Category
              </NavLink>
            </li>
          </ul>
        </li>

        <li className="nav-item">
          <NavLink to="/admin/shopping/product" className={linkClass}>
            Shopping Product
          </NavLink>
        </li>

        <li className="nav-item dropdown">
          <span
            className="nav-link dropdown-toggle text-white"
            role="button"
            data-bs-toggle="dropdown">
            Categories
          </span>

          <ul className="dropdown-menu dropdown-menu-dark">
            {categories.map((cat) => (
              <li key={cat._id}>
                <NavLink className="dropdown-item" to="/admin/home/category">
                  {cat.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </li>

        <li className="nav-item">
          <NavLink to="/admin/orders" className={linkClass}>
            Orders
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/admin/users" className={linkClass}>
            Users
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/admin/settings" className={linkClass}>
            Settings
          </NavLink>
        </li>

        <li className="nav-item mt-3">
          <NavLink to="/">
            <button className="btn btn-danger w-100">Logout</button>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
