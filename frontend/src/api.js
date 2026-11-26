// Backend (FastAPI) manzili
const API_URL = "http://127.0.0.1:8000";

// Hamma so'rovlar shu funksiya orqali ketadi
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(API_URL + url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error("Serverga ulanib bo'lmadi. Backend ishlayaptimi? (uvicorn app.main:app --reload)");
  }

  if (!response.ok) {
    let message = "Xatolik yuz berdi";
    try {
      const data = await response.json();
      if (typeof data.detail === "string") {
        message = data.detail; // masalan: "Mahsulot topilmadi"
      } else if (Array.isArray(data.detail)) {
        message = data.detail.map((d) => d.msg).join(", "); // 422 xatolari
      }
    } catch {
      // javob JSON emas, umumiy xabar qoladi
    }
    throw new Error(message);
  }

  if (response.status === 204) return null; // DELETE javobi bo'sh
  return response.json();
}

export function getItems(skip, limit) {
  return request(`/items/?skip=${skip}&limit=${limit}`);
}

export function createItem(item) {
  return request("/items/", { method: "POST", body: JSON.stringify(item) });
}

export function updateItem(id, item) {
  return request(`/items/${id}`, { method: "PUT", body: JSON.stringify(item) });
}

export function deleteItem(id) {
  return request(`/items/${id}`, { method: "DELETE" });
}
