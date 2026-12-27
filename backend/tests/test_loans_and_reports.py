from datetime import date
from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def auth_headers():
    email = "loan@example.com"
    client.post("/auth/register", json={"name": "Loan", "email": email, "password": "secret12"})
    r = client.post("/auth/login", data={"username": email, "password": "secret12"}, headers={"Content-Type": "application/x-www-form-urlencoded"})
    token = r.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_loans_and_reports_flow():
    headers = auth_headers()
    # add income and expense for reports
    client.post("/transactions/", json={"date": date.today().isoformat(), "amount": 500, "category": "salary", "description": "", "type": "income"}, headers=headers)
    client.post("/transactions/", json={"date": date.today().isoformat(), "amount": 200, "category": "food", "description": "", "type": "expense"}, headers=headers)
    # add loan
    r = client.post("/loans/", json={"principal": 1000, "interest_rate": 10, "start_date": date.today().isoformat(), "end_date": None, "status": "active"}, headers=headers)
    assert r.status_code == 200
    # reports
    r = client.get("/reports/by-category", headers=headers)
    assert r.status_code == 200
    r = client.get("/reports/monthly", headers=headers)
    assert r.status_code == 200


