from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def get_token():
    """
    Helper to obtain a valid JWT token for authenticated requests.
    Uses default admin credentials defined in the seed data.
    """
    r = client.post("/login", data={"username": "admin", "password": "admin123"})
    assert r.status_code == 200
    return r.json()["access_token"]

def test_login_success():
    """Verifies that login endpoint returns a valid token."""
    token = get_token()
    assert isinstance(token, str) and len(token) > 10

def test_create_and_list_estimates():
    """
    Full flow test:
    1. Authenticates using a valid token.
    2. Creates a new estimate.
    3. Lists all estimates and confirms the new one appears.
    """
    token = get_token()
    payload = {
        "customer_name": "John Doe",
        "description": "Brake Pad Replacement",
        "amount": 129.99,
        "status": "pending"
    }

    # Create new estimate
    r = client.post("/estimates", json=payload, headers={"Authorization": f"Bearer {token}"})
    assert r.status_code == 200
    created = r.json()
    assert created["customer_name"] == "John Doe"

    # List estimates and verify the created one exists
    r2 = client.get("/estimates", headers={"Authorization": f"Bearer {token}"})
    assert r2.status_code == 200
    items = r2.json()
    assert any(x["id"] == created["id"] for x in items), "Created estimate not found in list"
