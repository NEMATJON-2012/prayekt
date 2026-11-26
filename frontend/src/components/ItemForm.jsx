import { useEffect, useState } from "react";

function ItemForm({ editingItem, onSave, onCancel }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [formError, setFormError] = useState("");

  // "Tahrirlash" bosilganda maydonlarni to'ldiramiz, bekor qilinganda tozalaymiz
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setPrice(String(editingItem.price));
    } else {
      setName("");
      setPrice("");
    }
    setFormError("");
  }, [editingItem]);

  async function handleSubmit(e) {
    e.preventDefault();

    // backenddagi qoidalar bilan bir xil: nom kamida 2 harf, narx > 0
    const cleanName = name.trim();
    const priceNumber = Number(price);

    if (cleanName.length < 2) {
      setFormError("Nom kamida 2 ta harfdan iborat bo'lsin");
      return;
    }
    if (!(priceNumber > 0)) {
      setFormError("Narx noldan katta bo'lishi kerak");
      return;
    }

    setFormError("");
    const ok = await onSave({ name: cleanName, price: priceNumber });
    if (ok && !editingItem) {
      setName("");
      setPrice("");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editingItem ? "Mahsulotni tahrirlash" : "Yangi mahsulot"}</h2>

      <div className="form-row">
        <input
          type="text"
          placeholder="Nomi"
          value={name}
          maxLength={100}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Narxi"
          value={price}
          min="0"
          step="any"
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">{editingItem ? "Saqlash" : "Qo'shish"}</button>
        {editingItem && (
          <button type="button" className="secondary" onClick={onCancel}>
            Bekor qilish
          </button>
        )}
      </div>

      {formError && <p className="error">{formError}</p>}
    </form>
  );
}

export default ItemForm;
