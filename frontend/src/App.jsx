import { useEffect, useState } from "react";
import { createItem, deleteItem, getItems, updateItem } from "./api";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

const LIMIT = 10; // bir sahifada nechta mahsulot ko'rsatiladi

function App() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      // bitta ortiqcha mahsulot so'raymiz: keyingi sahifa bor-yo'qligini shundan bilamiz
      const data = await getItems(page * LIMIT, LIMIT + 1);
      setItems(data.slice(0, LIMIT));
      setHasNext(data.length > LIMIT);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // sahifa o'zgarganda ro'yxatni qayta yuklaymiz
  useEffect(() => {
    loadItems();
  }, [page]);

  // true qaytarsa forma tozalanadi
  async function handleSave(data) {
    setError("");
    try {
      if (editingItem) {
        await updateItem(editingItem.id, data);
        setEditingItem(null);
      } else {
        await createItem(data);
      }
      await loadItems();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`"${item.name}" o'chirilsinmi?`)) return;
    try {
      await deleteItem(item.id);
      if (editingItem && editingItem.id === item.id) setEditingItem(null);

      if (items.length === 1 && page > 0) {
        setPage(page - 1); // sahifada oxirgisi o'chdi, orqaga qaytamiz
      } else {
        await loadItems();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(item) {
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" }); // forma tepada
  }

  return (
    <div className="container">
      <h1>Mahsulotlar</h1>

      {error && <p className="error">{error}</p>}

      <ItemForm
        editingItem={editingItem}
        onSave={handleSave}
        onCancel={() => setEditingItem(null)}
      />

      <ItemList
        items={items}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 0}>
          ← Oldingi
        </button>
        <span>{page + 1}-sahifa</span>
        <button onClick={() => setPage(page + 1)} disabled={!hasNext}>
          Keyingi →
        </button>
      </div>
    </div>
  );
}

export default App;
