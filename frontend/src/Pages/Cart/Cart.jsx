import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= Update Quantity =================

  const updateQuantity = async (id, quantity) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/cart/${id}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= Delete =================

  const deleteCartItem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/cart/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // ================= Subtotal =================

  const subtotal = cart.reduce((total, item) => {
    const price = item.product.discountPrice || item.product.price;
    return total + price * item.quantity;
  }, 0);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center">🛒 Shopping Cart</h2>

      {cart.length === 0 ?
        <h4 className="text-center">Your Cart is Empty</h4>
      : <>
          <table className="table table-bordered table-hover align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th width="180">Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => {
                const price = item.product.discountPrice || item.product.price;

                return (
                  <tr key={item._id}>
                    <td>
                      <img
                        src={`http://localhost:5000/uploads/products/${item.product.images[0]}`}
                        alt={item.product.name}
                        width="80"
                        height="80"
                        style={{ objectFit: "cover" }}
                      />
                    </td>

                    <td>{item.product.name}</td>

                    <td>₹{price}</td>

                    <td>
                      <div className="d-flex justify-content-center align-items-center gap-2">
                        <button
                         className="bg-danger"
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }>
                          ➖
                        </button>

                        <strong>{item.quantity}</strong>

                        <button
                        className="bg-success"
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }>
                          ➕
                        </button>
                      </div>
                    </td>

                    <td>₹{price * item.quantity}</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteCartItem(item._id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4>
              Subtotal :<span className="text-success"> ₹{subtotal}</span>
            </h4>

            <div>
              <Link to="/shop" className="btn btn-secondary me-2">
                Continue Shopping
              </Link>

              <Link to="/checkout" className="btn btn-success">
                Checkout
              </Link>
            </div>
          </div>
        </>
      }
    </div>
  );
};

export default Cart;
