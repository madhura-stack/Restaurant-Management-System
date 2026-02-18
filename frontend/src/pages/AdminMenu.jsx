import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function AdminMenu() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    try {
      await axiosInstance.post("/menu", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Item uploaded successfully!");
      setName("");
      setPrice("");
      setImage(null);

    } catch (error) {
      console.log(error);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Add Menu Item</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />
        <br /><br />

        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
