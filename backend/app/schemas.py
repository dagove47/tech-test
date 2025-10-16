from pydantic import BaseModel, ConfigDict

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"

class EstimateBase(BaseModel):
    customer_name: str
    description: str
    amount: float
    status: str = "pending"

class EstimateCreate(EstimateBase):
    pass

class EstimateOut(EstimateBase):
    id: int
    model_config = ConfigDict(from_attributes=True)
