from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException
from fastcrud import FastCRUD, crud_router
from pydantic import BaseModel
from sqlalchemy import Float, String
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

DATABASE_URL = "postgresql+asyncpg://shop_user:parol123@localhost:5432/shop_db"

engine = create_async_engine(DATABASE_URL)
SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100))
    price: Mapped[float] = mapped_column(Float)


class ProductCreate(BaseModel):
    name: str
    price: float


class ProductUpdate(BaseModel):
    name: str | None = None
    price: float | None = None


class ProductRead(BaseModel):
    id: int
    name: str
    price: float


async def get_session():
    async with SessionLocal() as session:
        yield session


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield


app = FastAPI(title="FastCRUD + PostgreSQL", lifespan=lifespan)

product_router = crud_router(
    session=get_session,
    model=Product,
    create_schema=ProductCreate,
    update_schema=ProductUpdate,
    select_schema=ProductRead,
    path="/products",
    tags=["Mahsulotlar"],
)
app.include_router(product_router)

product_crud = FastCRUD(Product)


@app.get("/cheap-products/")
async def cheap_products(max_price: float = 20000, db: AsyncSession = Depends(get_session)):
    return await product_crud.get_multi(
        db,
        price__lte=max_price,
        sort_columns="price",
        sort_orders="asc",
    )


@app.get("/products-count/")
async def products_count(db: AsyncSession = Depends(get_session)):
    total = await product_crud.count(db)
    return {"jami": total}


@app.get("/product-by-name/{name}")
async def product_by_name(name: str, db: AsyncSession = Depends(get_session)):
    product = await product_crud.get(db, name=name)
    if product is None:
        raise HTTPException(status_code=404, detail="Topilmadi")
    return product
