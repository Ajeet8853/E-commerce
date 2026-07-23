import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css";
import { useCart } from "../../Context/CartContext";

const ProductDetails = () => {
  const { fetchCartCount } = useCart();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/products/details/${id}`,
      );

      setProduct(res.data.data);
    } catch (error) {
       console.log(error);
       console.log(error.response?.data);
    } finally {
      setLoading(false);
    }
  };

const addToCart = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/cart/add",
      {
        product: product._id,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

   if (res.data.success) {
     fetchCartCount();

     navigate("/cart");
   }
  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Something went wrong");
  }
};


  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        {/* Left */}

        <div className="col-md-5">
          <img
            src={`http://localhost:5000/uploads/products/${product.images[0]}`}
            className="img-fluid rounded shadow"
            alt={product.name}
          />
        </div>

        {/* Right */}

        <div className="col-md-7">
          <h2>{product.name}</h2>

          <h4 className="text-success mt-3">
            ₹{product.discountPrice || product.price}
          </h4>

          {product.discountPrice > 0 && (
            <h6 className="text-muted">
              <del>₹{product.price}</del>
            </h6>
          )}

          <hr />

          <p>
            <strong>Category :</strong> {product.category?.name}
          </p>

          <p>
            <strong>Brand :</strong> {product.brand}
          </p>

          <p>
            <strong>Stock :</strong> {product.stock}
          </p>

          <hr />

          <h5>Description</h5>

          <p>{product.description}</p>

          <button className="btn btn-success btn-lg" onClick={addToCart}>
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
