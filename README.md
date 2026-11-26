# FastAPI + PostgreSQL CRUD

Darslikdagi kodlar uchta bosqich bo'yicha joylashtirilgan.

## Papka tuzilmasi

```
fastapi-postgres-crud/
├── main.py              # 1-bosqich: hammasi bitta faylda
├── app/                 # 2-bosqich: modullarga ajratilgan variant
│   ├── __init__.py
│   ├── database.py      # ulanish, sessiya, get_db
│   ├── models.py        # SQLAlchemy modellari
│   ├── schemas.py       # Pydantic sxemalari
│   ├── crud.py          # baza bilan ishlash funksiyalari
│   └── main.py          # FastAPI endpointlari
├── fastcrud_app.py      # 3-bosqich: FastCRUD + asyncpg (async)
├── test_db.py           # bazaga ulanishni tekshirish
├── tests/               # 4-bosqich: avtomatik testlar (pytest)
│   ├── conftest.py      # test bazasi va fixture'lar
│   ├── test_birinchi.py # eng oddiy test
│   └── test_items.py    # CRUD + validatsiya testlari
├── frontend/            # 5-bosqich: React (Vite) sahifa
│   ├── package.json, vite.config.js, index.html
│   └── src/
│       ├── main.jsx, App.jsx, App.css
│       ├── api.js       # backend bilan aloqa (fetch)
│       └── components/  # ItemForm.jsx, ItemList.jsx
├── pytest.ini
├── requests.http        # VS Code (REST Client) uchun tayyor so'rovlar
├── sql/
│   ├── 01_create_user_and_db.sql
│   ├── 02_test_items_practice.sql
│   └── 03_create_test_db.sql   # shop_test_db (testlar uchun)
├── .env                 # DATABASE_URL (git'ga qo'shilmaydi)
├── .env.example
├── requirements.txt
├── requirements-dev.txt # + pytest, httpx, pytest-cov
└── .gitignore
```

## Ishga tushirish

1. PostgreSQL'da foydalanuvchi va bazani yarating:
   ```
   psql -U postgres -f sql/01_create_user_and_db.sql
   ```
   (Linux'da: `sudo -u postgres psql -f sql/01_create_user_and_db.sql`)

2. Virtual muhit va kutubxonalar:
   ```
   python -m venv venv
   # Windows: .\venv\Scripts\Activate.ps1
   # Linux/macOS: source venv/bin/activate
   pip install -r requirements.txt
   ```

3. Ulanishni tekshiring:
   ```
   python test_db.py
   ```

4. Variantlardan birini ishga tushiring:
   ```
   uvicorn main:app --reload              # 1-bosqich
   uvicorn app.main:app --reload          # 2-bosqich
   uvicorn fastcrud_app:app --reload      # 3-bosqich
   ```

5. Swagger: http://127.0.0.1:8000/docs

## API'ni tekshirish

**Qo'lda.** Server ishlab turganda:

```
curl.exe -i http://127.0.0.1:8000/items/
Invoke-RestMethod http://127.0.0.1:8000/items/
```

Yoki VS Code'da "REST Client" kengaytmasini o'rnatib, `requests.http` faylini oching va har bir so'rov ustidagi `Send Request` ni bosing.

**Avtomatik (pytest).** Testlar dev bazasiga tegmaydi, alohida `shop_test_db` ishlatadi:

```
psql -U postgres -f sql/03_create_test_db.sql   # bir marta
pip install -r requirements-dev.txt
pytest -v
pytest --cov=app --cov-report=term-missing      # coverage
```

Kutilgan natija: 16 ta test o'tadi.

## Frontend (React)

Node.js 20.19+ kerak (`node --version` bilan tekshiring). Backend ishlab turishi shart.

```
# 1-terminal (loyiha papkasi, venv yoqilgan)
uvicorn app.main:app --reload

# 2-terminal
cd frontend
npm install
npm run dev
```

Brauzerda http://localhost:5173 ni oching. Sahifada mahsulot qo'shish, tahrirlash, o'chirish va sahifalash (10 tadan) ishlaydi.

Backend manzili `frontend/src/api.js` ichidagi `API_URL` da yozilgan. CORS ruxsati `app/main.py` da (faqat 5173-port uchun).

## Eslatma

- Uchala variant bir xil `shop_db` bazasidan foydalanadi. 1 va 2-bosqich `items`, 3-bosqich `products` jadvalini yaratadi.
- Parol (`parol123`) faqat o'rganish uchun. Haqiqiy loyihada kuchli parol qo'ying.
- `fastcrud_app.py` va `main.py` ichida ulanish satri kod ichida yozilgan (darslikdagidek). `app/` varianti esa `.env` dan o'qiydi.
