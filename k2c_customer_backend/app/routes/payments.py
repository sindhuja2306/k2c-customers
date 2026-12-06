from fastapi import APIRouter, Depends, HTTPException
from app.core.dependencies import require_customer

router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/create")
def create_payment(user=Depends(require_customer)):
    raise HTTPException(
        status_code=501,
        detail="Payment gateway is not configured. Integrate a provider before enabling online payments."
    )


@router.post("/verify")
def verify_payment(user=Depends(require_customer)):
    raise HTTPException(
        status_code=501,
        detail="Payment verification is not configured. Verify gateway signatures on the server."
    )
