import { useEffect, useState } from "react";
import type { Product } from "../types/product";

export const ProductForm = ({
  initial,
  onSubmit,
}: {
  initial?: Product;
  onSubmit: (product: Product) => void;
}) => {
  const [form, setForm] = useState<Product>({
    id: Date.now(),
    name: "",
    price: 0,
    category: "",
    stock: 0,
    description: "",
  });

  const [error, setError] = useState("");

  // 🔥 THIS FIXES EDIT
  useEffect(() => {
    if (initial) {
      setForm(initial);
    }
  }, [initial]);

  const handleSubmit = () => {
    if (!form.name || !form.category || form.price <= 0) {
      setError("Name, Category and Price are required");
      return;
    }

    onSubmit(form);

    // reset after add
    if (!initial) {
      setForm({
        id: Date.now(),
        name: "",
        price: 0,
        category: "",
        stock: 0,
        description: "",
      });
    }

    setError("");
  };

  return (
    <div className="form-container">
      <h2>{initial ? "Edit Product" : "Add Product"}</h2>

      <div className="form-grid">
        <input
          value={form.name}
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          value={form.price}
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: +e.target.value })}
        />

        <input
          value={form.category}
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <input
          type="number"
          value={form.stock}
          placeholder="Stock"
          onChange={(e) => setForm({ ...form, stock: +e.target.value })}
        />

        <textarea
          value={form.description}
          placeholder="Description"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button onClick={handleSubmit}>
          {initial ? "Update Product" : "Add Product"}
        </button>
      </div>
    </div>
  );
};
