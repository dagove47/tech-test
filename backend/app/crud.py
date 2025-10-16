from sqlalchemy.orm import Session
from app import models, schemas

def get_estimates(db: Session, status: str = None, limit: int = 50, offset: int = 0):
    """
    Retrieves estimates from the database, optionally filtered by status.
    """
    query = db.query(models.Estimate)
    if status:
        query = query.filter(models.Estimate.status == status)
    return query.offset(offset).limit(limit).all()

def create_estimate(db: Session, estimate: schemas.EstimateCreate):
    """
    Inserts a new estimate record into the database.
    """
    new_estimate = models.Estimate(**estimate.model_dump())
    db.add(new_estimate)
    db.commit()
    db.refresh(new_estimate)
    return new_estimate

def update_status(db: Session, estimate_id: int, new_status: str):
    """
    Updates the status of an existing estimate.
    """
    estimate = db.query(models.Estimate).filter(models.Estimate.id == estimate_id).first()
    if not estimate:
        return None
    estimate.status = new_status
    db.commit()
    db.refresh(estimate)
    return estimate
