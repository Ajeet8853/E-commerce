import React, { useEffect, useState } from "react";
import "./shop.css"; // agar aapka custom css hai
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Shopping = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");

      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");

      console.log(res.data);

      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredProducts = products.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "" ||
      item.category?._id === selectedCategory ||
      item.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  const sortedProducts = [...filteredProducts];

  if (sortBy === "low") {
    sortedProducts.sort(
      (a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price),
    );
  }

  if (sortBy === "high") {
    sortedProducts.sort(
      (a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price),
    );
  }

  if (sortBy === "latest") {
    sortedProducts.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* ================= Sidebar ================= */}

        <div className="col-lg-3 mb-4">
          <div className="card shadow">
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">Categories</h5>
            </div>

            <div className="list-group list-group-flush">
              <button
                className={`list-group-item list-group-item-action ${
                  selectedCategory === "" ? "active" : ""
                }`}
                onClick={() => setSelectedCategory("")}>
                All Products
              </button>

              {categories.map((cat) => (
                <button
                  key={cat._id}
                  className={`list-group-item list-group-item-action ${
                    selectedCategory === cat._id ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(cat._id)}>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= Products ================= */}

        <div className="col-lg-9">
          <div className="card shadow">
            <div className="card-body">
              {/* Search */}

              <div className="row mb-4">
                <div className="row align-items-center mb-4">
                  <div className="col-md-7">
                    <input
                      type="text"
                      className="form-control search-box"
                      placeholder="🔍 Search Product..."
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                      }}
                    />
                  </div>

                  <div className="col-md-3">
                    <select
                      className="form-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}>
                      <option value="">Sort By</option>
                      <option value="latest">Latest</option>
                      <option value="low">Price Low → High</option>
                      <option value="high">Price High → Low</option>
                    </select>
                  </div>

                  <div className="col-md-2 text-end">
                    <strong>{filteredProducts.length}</strong> Products
                  </div>
                </div>

                <div className="col-md-4 text-end">
                  <h6 className="mt-2">
                    Total Products : {filteredProducts.length}
                  </h6>
                </div>
              </div>

              {/* Product Grid */}

              <div className="row">
                {products.length > 0 ?
                  sortedProducts.map((item) => (
                    <div
                      className="col-xl-4 col-lg-6 col-md-6 mb-4"
                      key={item._id}>
                      <div
                        className="card h-100 product-card shadow-sm"
                        onClick={() => navigate(`/product/${item._id}`)}
                        style={{ cursor: "pointer" }}>
                        <img
                          src={`http://localhost:5000/uploads/products/${item.images[0]}`}
                          className="card-img-top"
                          alt={item.name}
                        />

                        <div className="card-body">
                          <h5>{item.name}</h5>

                          <p className="text-success fw-bold">
                            ₹{item.discountPrice || item.price}
                          </p>

                          {item.discountPrice > 0 && (
                            <small className="text-muted">
                              <del>₹{item.price}</del>
                            </small>
                          )}
                        </div>

                        <div className="card-footer bg-white border-0">
                          <button className="btn btn-primary w-100">
                            Add To Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                : <h4 className="text-center">No Products Found</h4>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shopping;
