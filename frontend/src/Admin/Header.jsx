import React from "react";
import { NavLink } from "react-router-dom";
import Dashboard from "./Dashboard";

const Header = ({ children }) => {
  const linkClass = ({ isActive }) =>
    `nav-link text-white ${isActive ? "bg-secondary rounded" : ""}`;

  return (
    <div className="container-fluid">
      <div className="d-flex">
        {/* Sidebar */}
        <div
          className="bg-dark text-white p-3 vh-100"
          style={{ width: "230px" }}>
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
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/home/trendingcards">
                    Trending Cards
                  </NavLink>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <span
                className="nav-link dropdown-toggle text-white"
                role="button"
                data-bs-toggle="dropdown">
                Shopping
              </span>

              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/shopping/slider">
                    Slider
                  </NavLink>
                </li>
                <li>
                  <NavLink className="dropdown-item" to="/admin/shopping/cards">
                    Shopping Cards
                  </NavLink>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <span
                className="nav-link dropdown-toggle text-white"
                role="button"
                data-bs-toggle="dropdown">
                Categories
              </span>

              <ul className="dropdown-menu dropdown-menu-dark">
                <li>
                  <NavLink className="dropdown-item" to="/admin/categories/add">
                    Electronics
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/categories/list">
                    Fashion
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/categories/list">
                    Books
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/categories/list">
                    Home & Kitchen
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    className="dropdown-item"
                    to="/admin/categories/list">
                    Watches
                  </NavLink>
                </li>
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

            <li className="nav-item">
              <NavLink to="/" className={linkClass}>
                <button className="btn btn-danger"> Logout</button>
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 p-4 bg-light min-vh-100">{children}</div>
      </div>
    </div>
  );
};

export default Header;
