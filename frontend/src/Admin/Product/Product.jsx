import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Product = () => {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
    const [images, setImages] = useState([]);
    const [products, setProducts] = useState([]);

  const [product, setProduct] = useState({
    name: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    discountPrice: "",
    stock: "",
    isTrending: false,
    isFeatured: false,
    isActive: true,
  });
    
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/products/admin",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        console.log(res.data);

        setProducts(res.data.data);

       
      } catch (error) {
        console.log(error);
      }
    };

  useEffect(() => {
      fetchCategories();
      fetchProducts();
  }, []);

  const fetchCategories = async () => {
    try {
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

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(product).forEach((key) => {
        data.append(key, product[key]);
      });

      for (let i = 0; i < images.length; i++) {
        data.append("images", images[i]);
      }

      if (editId) {
        await axios.put(`http://localhost:5000/api/products/${editId}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Product Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/products", data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Product Added Successfully");
      }

      
        fetchProducts();

        setEditId(null);

        setProduct({
          name: "",
          description: "",
          category: "",
          brand: "",
          price: "",
          discountPrice: "",
          stock: "",
          isTrending: false,
          isFeatured: false,
          isActive: true,
        });

        setImages([]);
        setShowModal(false);
    } catch (error) {
      console.log(error);
    }
    };
    
    const editProduct = (item) => {
      setEditId(item._id);

      setProduct({
        name: item.name,
        description: item.description,
        category: item.category?._id || item.category,
        brand: item.brand,
        price: item.price,
        discountPrice: item.discountPrice,
        stock: item.stock,
        isTrending: item.isTrending,
        isFeatured: item.isFeatured,
        isActive: item.isActive,
      });

      setImages([]);
      setShowModal(true);
    };

    const deleteProduct = async (id) => {
      if (!window.confirm("Delete Product?")) return;

      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Product Deleted Successfully");

        fetchProducts();
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Product Management</h2>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowModal(true)}>
          + Add Product
        </button>
      </div>
      {showModal && (
        <>
          <div
            className="modal fade show"
            style={{
              display: "block",
              background: "rgba(0,0,0,0.5)",
            }}>
            <div className="modal-dialog modal-md modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {editId ? "Edit Product" : "Add Product"}
                  </h5>

                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}></button>
                </div>

                <div className="modal-body">
                  <form onSubmit={submit}>
                    <input
                      className="form-control mb-3"
                      placeholder="Product Name"
                      value={product.name}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          name: e.target.value,
                        })
                      }
                    />

                    <textarea
                      className="form-control mb-3"
                      rows="4"
                      placeholder="Description"
                      value={product.description}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          description: e.target.value,
                        })
                      }
                    />

                    <select
                      className="form-select mb-3"
                      value={product.category}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          category: e.target.value,
                        })
                      }>
                      <option value="">Select Category</option>

                      {categories.map((cat) => (
                        <option key={cat._id} value={cat._id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>

                    <input
                      className="form-control mb-3"
                      placeholder="Brand"
                      value={product.brand}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          brand: e.target.value,
                        })
                      }
                    />

                    <input
                      type="number"
                      className="form-control mb-3"
                      placeholder="Price"
                      value={product.price}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          price: e.target.value,
                        })
                      }
                    />

                    <input
                      type="number"
                      className="form-control mb-3"
                      placeholder="Discount Price"
                      value={product.discountPrice}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          discountPrice: e.target.value,
                        })
                      }
                    />

                    <input
                      type="number"
                      className="form-control mb-3"
                      placeholder="Stock"
                      value={product.stock}
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          stock: e.target.value,
                        })
                      }
                    />

                    <input
                      type="file"
                      multiple
                      className="form-control mb-3"
                      onChange={(e) => setImages(e.target.files)}
                    />

                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={product.isTrending}
                        onChange={(e) =>
                          setProduct({
                            ...product,
                            isTrending: e.target.checked,
                          })
                        }
                      />

                      <label className="form-check-label">
                        Trending Product
                      </label>
                    </div>

                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={product.isFeatured}
                        onChange={(e) =>
                          setProduct({
                            ...product,
                            isFeatured: e.target.checked,
                          })
                        }
                      />

                      <label className="form-check-label">
                        Featured Product
                      </label>
                    </div>

                    <br />

                    <div className="mt-4 d-flex justify-content-end gap-2">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setShowModal(false)}>
                        Cancel
                      </button>

                      <button type="submit" className="btn btn-success">
                        {editId ? "Update Product" : "Save Product"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="card shadow mt-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">Product List</h5>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ?
                products.map((item) => (
                  <tr key={item._id}>
                    <td width="90">
                      <img
                        src={`http://localhost:5000/uploads/products/${item.images[0]}`}
                        alt={item.name}
                        width="70"
                        height="70"
                        className="rounded"
                        style={{ objectFit: "cover" }}
                      />
                    </td>

                    <td>{item.name}</td>

                    <td>{item.category?.name}</td>

                    <td>₹{item.price}</td>

                    <td>{item.stock}</td>

                    <td>
                      <span
                        className={`badge ${
                          item.isActive ? "bg-success" : "bg-danger"
                        }`}>
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editProduct(item)}>
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteProduct(item._id)}>
                        Delete
                      </button>

                     
                    </td>
                  </tr>
                ))
              : <tr>
                  <td colSpan="7" className="text-center py-4">
                    No Products Found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Product;
