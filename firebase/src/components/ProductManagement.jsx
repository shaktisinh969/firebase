import React, { useEffect, useState } from "react";
import {
  collection,
  serverTimestamp,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";

const ProductManagement = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: "",
  });

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      const docRef = doc(db, "products", editId);

      await updateDoc(docRef, {
        ...form,
      });

      alert("Product Updated Successfully");

      setEditId(null);
    } else {
      await addDoc(collection(db, "products"), {
        ...form,
        createdAt: serverTimestamp(),
      });

      alert("Product Added Successfully");
    }

    setForm({
      name: "",
      description: "",
      image: "",
    });
  };

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        const productData = snapshot.docs.map((p) => ({
          docId: p.id,
          ...p.data(),
        }));

        setProducts(productData);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "products", id));

    alert("Product Deleted Successfully");
  };

  const handleEdit = (product) => {
    setEditId(product.docId);

    setForm({
      name: product.name,
      description: product.description,
      image: product.image,
    });
  };

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.docId}>
              <td>
                <img src={p.image} alt={p.name} />
              </td>

              <td>{p.name}</td>

              <td>{p.description}</td>

              <td>
                <button onClick={() => handleEdit(p)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(p.docId)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleSubmit}>
        <h2>
          {editId ? "Update Product" : "Add New Product"}
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="description"
          placeholder="Enter Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Enter Image URL"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default ProductManagement;