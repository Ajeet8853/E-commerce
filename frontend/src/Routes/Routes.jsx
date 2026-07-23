import { createBrowserRouter } from "react-router-dom";

// Layouts
import MainLayout from "../Admin/MainLayout";
import AdminLayout from "../Admin/Adminlayout";

// User Pages
import Home from "../Pages/Home/Home";
import Shop from "../Pages/Shop/Shop";
import ProductDetails from "../Pages/Shop/ProductDetails";
import Login from "../Pages/User/Login";
import Register from "../Pages/User/NewUser";
import Cart from "../Pages/Cart/Cart";
import Checkout from "../Pages/Checkout/Checkout";
import ErrorPage from "../Pages/ErrorPages/ErrorPage";

// Admin Pages
import Dashboard from "../Admin/Dashboard";
import Banner from "../Admin/Home/Banner";
import Categories from "../Admin/Home/Category";
import Product from "../Admin/Product/Product";
import Users from "../Admin/Users/Users";
// import Orders from "../Admin/Orders";
// import Settings from "../Admin/Settings";

const router = createBrowserRouter([
  // ===========================
  // User Routes
  // ===========================

  {
    path: "/",
    element: <MainLayout />, // Navbar + Footer
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "shop",
        element: <Shop />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },

      // ===========================
      // Admin Routes
      // ===========================

      {
        path: "admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "dashboard",
            element: <Dashboard />,
          },
          {
            path: "home/banner",
            element: <Banner />,
          },
          {
            path: "home/category",
            element: <Categories />,
          },
          {
            path: "shopping/product",
            element: <Product />,
          },
          {
            path: "users",
            element: <Users />,
          },
        ],
      },
    ],
  },

  // ===========================
  // 404 Page
  // ===========================

  {
    path: "*",
    element: <ErrorPage />,
  },
]);

export default router;
