import { useEffect, useState } from "react";
import "./Home.css";
import axios from "axios";

const Home = () => {
  const [banners, setBanners] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchBanners();
    fetchCategories();
    fetchTrendingProducts();
  }, []);

  // ===============================
  // Banner
  // ===============================
  const fetchBanners = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/banner");
      setBanners(res.data.data);
    } catch (error) {
      console.log("Banner Error:", error);
    }
  };

  // ===============================
  // Categories
  // ===============================
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");

      setCategories(res.data.data);
    } catch (error) {
      console.log("Category Error:", error);
    }
  };

  // ===============================
  // Trending Products
  // ===============================
  const fetchTrendingProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products/trending",
      );

      setProducts(res.data.data);
    } catch (error) {
      console.log("Product Error:", error);
    }
  };

  return (
    <main className="home">
      {/* ===============================
            Dynamic Banner
      =============================== */}

      {banners.length > 0 && (
        <div
          id="homeBannerSlider"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel">
          {/* Indicators */}
          <div className="carousel-indicators">
            {banners.map((_, index) => (
              <button
                key={index}
                type="button"
                data-bs-target="#homeBannerSlider"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}></button>
            ))}
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            {banners.map((banner, index) => (
              <div
                key={banner._id}
                className={`carousel-item ${index === 0 ? "active" : ""}`}>
                <section
                  className="banner"
                  style={{
                    backgroundImage: `url(http://localhost:5000/uploads/banners/${banner.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    height: "500px",
                    display: "flex",
                    alignItems: "center",
                  }}>
                  <div className="banner-content container">
                    <h1>{banner.title}</h1>

                    <p>{banner.subtitle}</p>

                    {banner.discount && (
                      <h3 style={{ color: "#ff5722" }}>{banner.discount}</h3>
                    )}

                    <a href={banner.buttonLink}>
                      <button className="banner-btn">
                        {banner.buttonText}
                      </button>
                    </a>
                  </div>
                </section>
              </div>
            ))}
          </div>

          {/* Prev */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#homeBannerSlider"
            data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>

          {/* Next */}
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#homeBannerSlider"
            data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      )}

      {/* ===============================
            Categories
      =============================== */}

      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>

        <div className="category-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat._id}>
              <img
                src={`http://localhost:5000/uploads/categories/${cat.image}`}
                alt={cat.name}
                className="category-img"
              />

              <h5>{cat.name}</h5>
            </div>
          ))}
        </div>
      </section>

      {/* ===============================
            Trending Products
      =============================== */}

      <section className="trending">
        <h2 className="section-title">Trending Products</h2>

        <div className="product-grid">
          {products.length > 0 ?
            products.map((item) => (
              <div className="product-card" key={item._id}>
                <img
                  src={`http://localhost:5000/uploads/products/${item.images[0]}`}
                  className="card-img-top"
                  alt={item.name}
                />

                <h4>{item.name}</h4>

                <p>₹{item.price}</p>

                <button className="product-btn">Add to Cart</button>
              </div>
            ))
          : <p>No trending products</p>}
        </div>
      </section>
    </main>
  );
};

export default Home;
