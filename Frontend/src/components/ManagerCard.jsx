export default function ManagerCard({ manager }) {
  return (
    <article className="manager-item">
      <h3>{manager.name}</h3>
      <p><strong>Category:</strong> {manager.category}</p>
      <p><strong>Price:</strong> ₹{Number(manager.price).toFixed(2)}</p>
    </article>
  );
}
