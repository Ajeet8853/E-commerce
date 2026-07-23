import { useEffect, useState } from "react";
import axios from "axios";

const Banner = () => {
  const [banners, setBanners] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    discount: "",
    buttonText: "",
    buttonLink: "",
    isActive: true,
  });

  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  // ==========================
  // Get All Banner
  // ==========================

 const fetchBanner = async () => {
   try {
     const res = await axios.get("http://localhost:5000/api/banner/admin", {
       headers: {
         Authorization: `Bearer ${token}`,
       },
     });

     console.log("API Response:", res.data);

     setBanners(res.data.data);
   } catch (error) {
     console.log(error.response?.data || error.message);
   }
 };

  useEffect(() => {
    fetchBanner();
  }, []);

  // ==========================
  // Add Banner
  // ==========================

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("title", form.title);
      data.append("subtitle", form.subtitle);
      data.append("discount", form.discount);
      data.append("buttonText", form.buttonText);
      data.append("buttonLink", form.buttonLink);
      data.append("isActive", form.isActive);
if (image) {
  data.append("image", image);
      }
      
      if (editId) {
        await axios.put(`http://localhost:5000/api/banner/${editId}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Banner Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/banner", data, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Banner Added Successfully");
      }

      setEditId(null);

      setForm({
        title: "",
        subtitle: "",
        discount: "",
        buttonText: "",
        buttonLink: "",
        isActive: true,
      });

      setImage(null);

      fetchBanner();
    } catch (error) {
      console.log("Full Error:", error);
      console.log("Response:", error.response);
      console.log("Data:", error.response?.data);

      alert(error.response?.data?.message || error.message);
    }
  };


  const editBanner = (banner) => {
    setEditId(banner._id);

    setForm({
      title: banner.title,
      subtitle: banner.subtitle,
      discount: banner.discount,
      buttonText: banner.buttonText,
      buttonLink: banner.buttonLink,
      isActive: banner.isActive,
    });

    setImage(null);
  };


  // ==========================
  // Delete Banner
  // ==========================

  const deleteBanner = async (id) => {
    if (!window.confirm("Delete Banner?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/banner/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchBanner();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Banner Management</h2>

      <form onSubmit={submit}>
        <input
          className="form-control mb-3"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Subtitle"
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Discount"
          value={form.discount}
          onChange={(e) => setForm({ ...form, discount: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Button Text"
          value={form.buttonText}
          onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Button Link"
          value={form.buttonLink}
          onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
        />

        <input
          type="file"
          className="form-control mb-3"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="btn btn-success">
          {editId ? "Update Banner" : "Save Banner"}
        </button>
      </form>

      <hr />

      <h3>Banner List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Discount</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {banners.map((banner) => (
            <tr key={banner._id}>
              <td width="170">
                <img
                  src={`http://localhost:5000/uploads/banners/${banner.image}`}
                  width="150"
                  alt=""
                />
              </td>

              <td>{banner.title}</td>

              <td>{banner.discount}</td>

              <td>{banner.isActive ? "Active" : "Inactive"}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editBanner(banner)}>
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteBanner(banner._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Banner;
