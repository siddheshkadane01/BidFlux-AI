from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    AuctionData,
    BidPredictionInput,
    AIPrediction,
    BudgetRecommendation
)
from app.services.ai_service import ai_service

router = APIRouter(prefix="/api/ai", tags=["AI"])

@router.post("/recommend-budget", response_model=BudgetRecommendation)
async def recommend_budget(auction_data: AuctionData):
    """
    Get AI-powered budget recommendations for an auction
    
    This endpoint analyzes auction parameters and provides:
    - Minimum recommended budget
    - Maximum recommended budget
    - Optimal budget based on category and market conditions
    
    **Use Case**: Buyers can use this before creating an auction to set competitive starting budgets
    """
    try:
        recommendation = ai_service.recommend_budget(auction_data)
        return recommendation
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate recommendation: {str(e)}")

@router.post("/predict-bid", response_model=AIPrediction)
async def predict_bid(bid_input: BidPredictionInput):
    """
    Predict bid success probability and get intelligent recommendations
    
    This endpoint provides:
    - Win probability for a potential bid
    - Suggested bid amount
    - Budget recommendations
    - Actionable insights based on auction state
    
    **Use Case**: Sellers use this to make data-driven bidding decisions
    """
    try:
        prediction = ai_service.predict_bid_success(bid_input)
        return prediction
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate prediction: {str(e)}")
