import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ManagerForm from "../components/ManagerForm";
import ManagerCard from "../components/ManagerCard";

export default function Manager() {
  const { isAdmin } = useAuth();
  const [managers, setManagers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadManagers = useCallback(async () => {
    try {
      const { data } = await api.get("/managers");
      setManagers(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.response?.status === 403
        ? "You do not have permission to view the menu."
        : "Could not load menu items. Check that the backend and database are running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadManagers();
  }, [loadManagers]);

  const handleSave = async (menuItem) => {
    try {
      if (editing) {
        await api.put(`/managers/${editing.id}`, menuItem);
      } else {
        await api.post("/managers", menuItem);
      }
      setEditing(null);
      await loadManagers();
      return true;
    } catch (err) {
      setError(err.response?.status === 403
        ? "Only administrators can add or update menu items."
        : "Could not save the menu item. Please check the entered values.");
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;
    try {
      await api.delete(`/managers/${id}`);
      if (editing?.id === id) setEditing(null);
      await loadManagers();
    } catch (err) {
      setError(err.response?.status === 403
        ? "Only administrators can delete menu items."
        : "Could not delete this menu item.");
    }
  };

  return (
    <section className="manager-page">
      <h2>Restaurant Menu</h2>
     
      {error && <p className="error" role="alert">{error}</p>}

      {isAdmin && (
        <ManagerForm
          key={editing?.id ?? "new"}
          initial={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <p>Loading menu...</p>
      ) : managers.length === 0 ? (
        <p>No menu items are available yet.</p>
      ) : (
        <div className="manager-list">
          {managers.map((manager) => (
            <div key={manager.id}>
              <ManagerCard manager={manager} />
              {isAdmin && (
                <div className="row">
                  <button className="secondary" onClick={() => setEditing(manager)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(manager.id)}>Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
