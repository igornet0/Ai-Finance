from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_register_and_login(tmp_path):
    # Note: using the live DB; ideally configure a test DB and migrations
    email = "user@example.com"
    # register
    client.post("/auth/register", json={"name": "Test", "email": email, "password": "secret12"})
    # login
    r = client.post("/auth/login", data={"username": email, "password": "secret12"}, headers={"Content-Type": "application/x-www-form-urlencoded"})
    assert r.status_code == 200
    assert "access_token" in r.json()


