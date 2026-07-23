import { useEffect, useState } from "react";
import axios from "axios";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);

  const [cat, setCat] = useState({
    name: "",
    slug: "",
    isActive: true,
  });

  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("name", cat.name);
      data.append("slug", cat.slug);
      data.append("isActive", cat.isActive);

      if (image) {
        data.append("image", image);
      }

      if (editId) {
        await axios.put(
          `http://localhost:5000/api/categories/${editId}`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        alert("Category Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/categories", data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Category Added Successfully");
      }

      setCat({
        name: "",
        slug: "",
        isActive: true,
      });

      setImage(null);
      setEditId(null);
      fetchCategories();

     // fetchCategories();
    } catch (error) {
      console.log("Full Error:", error);
      console.log("Response:", error.response?.data);
      alert(error.response?.data?.message || error.message);
    }
  };

  const editCategory = (category) => {
    setEditId(category._id);

    setCat({
      name: category.name,
      slug: category.slug,
      isActive: category.isActive,
    });

    setImage(null);
  };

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

      console.log(res.data);

      setCategories(res.data.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);


  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/categories/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Category Deleted Successfully");
      fetchCategories();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <>
      <form className="container" style={{ maxWidth: "60%" }} onSubmit={submit}>
        <h3>Category Management</h3>

        <input
          type="text"
          className="form-control"
          placeholder="Category Name"
          value={cat.name}
          onChange={(e) => setCat({ ...cat, name: e.target.value })}
        />
        <br />

        <input
          type="text"
          className="form-control"
          placeholder="Slug"
          value={cat.slug}
          onChange={(e) => setCat({ ...cat, slug: e.target.value })}
        />
        <br />

        <input
          type="file"
          className="form-control"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <br />

        <button className="form-control btn btn-success">
          {editId ? "Update Category" : "Add Category"}
        </button>
      </form>

      <div className="table-responsive mt-4">
        <table className="table table-bordered table-hover align-middle text-center">
          <thead className="table-dark">
            <tr>
              <th style={{ width: "100px" }}>Image</th>
              <th>Category Name</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.length > 0 ?
              categories.map((category) => (
                <tr key={category._id}>
                  <td>
                    <img
                      src={`http://localhost:5000/uploads/categories/${category.image}`}
                      alt={category.name}
                      width="70"
                      height="70"
                      className="rounded shadow-sm border"
                      style={{ objectFit: "cover" }}
                    />
                  </td>

                  <td className="fw-semibold">{category.name}</td>

                  <td>{category.slug}</td>

                  <td>
                    <span
                      className={`badge ${
                        category.isActive ? "bg-success" : "bg-danger"
                      }`}>
                      {category.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editCategory(category)}>
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteCategory(category._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            : <tr>
                <td colSpan="5" className="text-center py-4">
                  No Categories Found
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Categories;
