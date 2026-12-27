from datetime import date
from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def register_and_login():
    email = "tx@example.com"
    client.post("/auth/register", json={"name": "Tx", "email": email, "password": "secret12"})
    r = client.post("/auth/login", data={"username": email, "password": "secret12"}, headers={"Content-Type": "application/x-www-form-urlencoded"})
    token = r.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_create_and_list_transactions():
    headers = register_and_login()
    payload = {
        "date": date.today().isoformat(),
        "amount": 100.5,
        "category": "food",
        "description": "Lunch",
        "type": "expense",
    }
    r = client.post("/transactions/", json=payload, headers=headers)
    assert r.status_code == 200
    r = client.get("/transactions/", headers=headers)
    assert r.status_code == 200
    items = r.json()
    assert any(i["category"] == "food" for i in items)


