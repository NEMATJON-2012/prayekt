from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict
from sqlalchemy import Column, Float, Integer, String, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

DATABASE_URL = "postgresql+psycopg://shop_user:parol123@localhost:5432/shop_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class ItemModel(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    price = Column(Float, nullable=False)


Base.metadata.create_all(bind=engine)


class ItemCreate(BaseModel):
    name: str
    price: float


class ItemResponse(ItemCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)


app = FastAPI(title="Mahsulotlar CRUD API")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/items/", response_model=ItemResponse, status_code=201)
def create_item(item: ItemCreate, db: Session = Depends(get_db)):
    db_item = ItemModel(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@app.get("/items/", response_model=list[ItemResponse])
def read_items(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return db.query(ItemModel).offset(skip).limit(limit).all()


@app.get("/items/{item_id}", response_model=ItemResponse)
def read_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.get(ItemModel, item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    return db_item


@app.put("/items/{item_id}", response_model=ItemResponse)
def update_item(item_id: int, item: ItemCreate, db: Session = Depends(get_db)):
    db_item = db.get(ItemModel, item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    db_item.name = item.name
    db_item.price = item.price
    db.commit()
    db.refresh(db_item)
    return db_item


@app.delete("/items/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.get(ItemModel, item_id)
    if db_item is None:
        raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
    db.delete(db_item)
    db.commit()
    return {"detail": "Mahsulot o'chirildi"}
