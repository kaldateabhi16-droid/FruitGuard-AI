from database.database import SessionLocal
from database import models

db = SessionLocal()
users = db.query(models.User).all()
print(f"Total registered users in database: {len(users)}")
for u in users:
    print(f"ID: {u.id} | Name: {u.name} | Email: {u.email}")
