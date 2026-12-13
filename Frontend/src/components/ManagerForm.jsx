
import { useState } from "react";

const emptyForm = {
  name: "",
  category: "",
  price: ""
};

function ManagerForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? {
          name: initial.name,
          category: initial.category,
          price: initial.price
        }
      : { ...emptyForm }
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const numericPrice = Number(form.price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) return;

    const ok = await onSave({
      ...form,
      name: form.name.trim(),
      category: form.category.trim(),
      price: numericPrice
    });

    if (ok && !initial) {
      setForm({ ...emptyForm });
    }
  };

  return (
    <form
      className="card manager-form"
      onSubmit={handleSubmit}
    >
      <h3>
        {initial
          ? `Edit Menu Item #${initial.id}`
          : "Add Menu Item"}
      </h3>

      <input
        name="name"
        placeholder="Menu Item Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        min="0"
        step="0.01"
        required
      />

      <div className="row">
        <button type="submit">
          {initial ? "Update Menu Item" : "Add Menu Item"}
        </button>

        {initial && (
          <button
            type="button"
            className="secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ManagerForm;
