from pydantic import BaseModel, Field
from typing import List, Optional

class AuctionData(BaseModel):
    """Input model for auction data"""
    category: str = Field(..., description="Auction category")
    description: str = Field(..., description="Auction description")
    startingBudget: float = Field(..., gt=0, description="Starting budget amount")
    duration: int = Field(..., gt=0, description="Auction duration in hours")
    
class BidHistory(BaseModel):
    """Historical bid data for prediction"""
    amount: float
    timestamp: str
    
class BidPredictionInput(BaseModel):
    """Input model for bid prediction"""
    auctionId: str
    currentLowestBid: float
    startingBudget: float
    timeRemaining: int = Field(..., description="Time remaining in minutes")
    totalBids: int
    bidHistory: Optional[List[BidHistory]] = []

class BudgetRecommendation(BaseModel):
    """Budget recommendation output"""
    min: float
    max: float
    optimal: float

class AIPrediction(BaseModel):
    """AI prediction response"""
    recommendedBudget: BudgetRecommendation
    winProbability: float = Field(..., ge=0, le=1, description="Probability of winning (0-1)")
    confidence: float = Field(..., ge=0, le=1, description="Confidence score (0-1)")
    suggestedBidAmount: float
    insights: List[str]

class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    message: str
    version: str
