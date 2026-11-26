function ItemList({ items, loading, onEdit, onDelete }) {
  if (loading) return <p className="info">Yuklanmoqda...</p>;
  if (items.length === 0) return <p className="info">Mahsulotlar yo'q</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nomi</th>
          <th>Narxi</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.price.toLocaleString("ru-RU")}</td>
            <td className="actions">
              <button className="secondary" onClick={() => onEdit(item)}>
                Tahrirlash
              </button>
              <button className="danger" onClick={() => onDelete(item)}>
                O'chirish
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemList;
