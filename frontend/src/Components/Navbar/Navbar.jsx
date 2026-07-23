import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import {
  FaHome,
  FaStore,
  FaUser,
  FaShoppingCart,
  FaSignInAlt,
  FaUserPlus,
  FaTools,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";

const Navbar = () => {
  const activeClass = "nav-link active fw-bold text-warning";
  const normalClass = "nav-link text-white";
const { cartCount } = useCart();

  const fetchCartCount = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const res = await axios.get("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

     
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, []);
  

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top shadow"
      style={{
        backgroundColor: "#173B47",
        zIndex: 1050,
      }}>
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          🛒 MyShop
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar">
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Content */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* Center Links */}
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }>
                <FaHome className="me-1" /> Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }>
                <FaStore className="me-1" /> Shopping
              </NavLink>
            </li>

            {/* Dropdown */}

            <li className="nav-item">
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }>
                <FaUserPlus className="me-1" /> Sign Up
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }>
                <FaSignInAlt className="me-1" /> Login
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/admin/dashboard"
                className={({ isActive }) =>
                  isActive ? activeClass : normalClass
                }>
                <FaTools className="me-1" /> Admin
              </NavLink>
            </li>
          </ul>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-2">
            {/* Search */}

            {/* Account */}
            <button className="btn btn-outline-light btn-sm">
              <FaUser />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              className="btn btn-outline-light btn-sm position-relative">
              <FaShoppingCart />

              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
