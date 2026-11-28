from database.database import SessionLocal
from database import models, crud
import bcrypt

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

db = SessionLocal()
email = "demo@fruitguard.ai"
password = "password123"

user = crud.get_user_by_email(db, email)
if not user:
    pw_hash = hash_password(password)
    user = crud.create_user(db, name="Demo User", email=email, password_hash=pw_hash)
    print(f"Created demo user: {email} / {password}")
else:
    # Update password
    user.password_hash = hash_password(password)
    db.commit()
    print(f"Updated demo user password: {email} / {password}")

# Also update om (123@gmail.com) and Raghav (abc@gmail.com) to password123 in case user tried those
for u_email in ["123@gmail.com", "abc@gmail.com", "kaldateabhi16@gmail.com"]:
    u = crud.get_user_by_email(db, u_email)
    if u:
        u.password_hash = hash_password("password123")
        db.commit()
        print(f"Reset password for {u_email} to 'password123'")
