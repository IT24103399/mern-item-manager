import { deleteItem } from './api';
export default function ItemList({ items, onRefresh }) {
  const handleDelete = async (id) => {
    await deleteItem(id);
    onRefresh();
  };
  // Ensure items is an array
  const itemList = Array.isArray(items) ? items : [];
  return (
    <div>
      <h2>Items</h2>
      {itemList.length === 0 ? (
        <p>No items found.</p>
      ) : (
        itemList.map(item => (
        <div key={item._id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <p><strong>Price: ${item.price}</strong></p>
          <button onClick={() => handleDelete(item._id)}>Delete</button>
        </div>
      ))
      )}
    </div>
  );
}