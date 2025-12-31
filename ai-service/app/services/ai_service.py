import numpy as np
from typing import List
from app.models.schemas import (
    AuctionData,
    BidPredictionInput,
    AIPrediction,
    BudgetRecommendation
)

class AIService:
    """
    AI Service for BidFlux
    
    This service provides ML-powered recommendations for auctions and bids.
    In a production environment, you would:
    1. Train models on historical auction data
    2. Use more sophisticated algorithms (e.g., Random Forest, Neural Networks)
    3. Implement model versioning and A/B testing
    4. Add model monitoring and retraining pipelines
    
    For now, we use rule-based heuristics as a foundation.
    """
    
    def __init__(self):
        """Initialize the AI service"""
        # Category-based multipliers (learned from historical data in production)
        self.category_multipliers = {
            'technology': 1.2,
            'services': 1.0,
            'manufacturing': 0.9,
            'consulting': 1.1,
            'marketing': 1.05,
            'default': 1.0
        }
    
    def recommend_budget(self, auction_data: AuctionData) -> BudgetRecommendation:
        """
        Recommend optimal budget for an auction
        
        In production, this would:
        - Analyze historical auctions in the same category
        - Consider market conditions and seasonality
        - Use regression models to predict optimal budget
        
        Args:
            auction_data: Auction information
            
        Returns:
            BudgetRecommendation with min, max, and optimal values
        """
        base_budget = auction_data.startingBudget
        
        # Get category multiplier
        category = auction_data.category.lower()
        multiplier = self.category_multipliers.get(category, self.category_multipliers['default'])
        
        # Calculate recommendations
        # In production: Use ML model trained on historical data
        optimal = base_budget * multiplier
        min_budget = optimal * 0.7  # 70% of optimal
        max_budget = optimal * 1.3  # 130% of optimal
        
        return BudgetRecommendation(
            min=round(min_budget, 2),
            max=round(max_budget, 2),
            optimal=round(optimal, 2)
        )
    
    def predict_bid_success(self, bid_input: BidPredictionInput) -> AIPrediction:
        """
        Predict the success probability of a bid and provide recommendations
        
        In production, this would:
        - Use trained classification models (Random Forest, XGBoost)
        - Analyze bidding patterns and user behavior
        - Consider time series data of bid progression
        - Factor in seller reputation and historical win rates
        
        Args:
            bid_input: Current bid and auction state
            
        Returns:
            AIPrediction with probability, suggestions, and insights
        """
        # Calculate basic metrics
        price_reduction = 1 - (bid_input.currentLowestBid / bid_input.startingBudget)
        time_factor = bid_input.timeRemaining / 60  # Convert to hours
        
        # Win probability calculation (simplified heuristic)
        # In production: Use trained classification model
        base_probability = 0.5
        
        # Factors that increase win probability:
        # 1. Lower bid amount relative to current lowest
        # 2. More time remaining (early bids have advantages)
        # 3. Fewer total bids (less competition)
        
        if price_reduction > 0.3:  # 30%+ reduction
            base_probability += 0.2
        elif price_reduction > 0.15:  # 15-30% reduction
            base_probability += 0.1
            
        if time_factor > 12:  # More than 12 hours remaining
            base_probability += 0.1
        elif time_factor < 2:  # Less than 2 hours remaining
            base_probability -= 0.1
            
        if bid_input.totalBids < 5:
            base_probability += 0.1
        elif bid_input.totalBids > 20:
            base_probability -= 0.1
        
        win_probability = np.clip(base_probability, 0.0, 1.0)
        
        # Calculate suggested bid amount
        # In production: Use regression model
        current_bid = bid_input.currentLowestBid
        suggested_bid = current_bid * 0.95  # 5% lower than current lowest
        
        # Generate insights
        insights = self._generate_insights(
            price_reduction,
            time_factor,
            bid_input.totalBids,
            win_probability
        )
        
        # Budget recommendation based on current state
        recommended_budget = BudgetRecommendation(
            min=round(suggested_bid * 0.9, 2),
            max=round(current_bid, 2),
            optimal=round(suggested_bid, 2)
        )
        
        # Confidence score (how confident we are in our prediction)
        # In production: Based on model uncertainty, data quality, etc.
        confidence = 0.75 if bid_input.totalBids > 3 else 0.60
        
        return AIPrediction(
            recommendedBudget=recommended_budget,
            winProbability=round(win_probability, 2),
            confidence=round(confidence, 2),
            suggestedBidAmount=round(suggested_bid, 2),
            insights=insights
        )
    
    def _generate_insights(
        self,
        price_reduction: float,
        time_factor: float,
        total_bids: int,
        win_probability: float
    ) -> List[str]:
        """Generate actionable insights for the bidder"""
        insights = []
        
        # Price insights
        if price_reduction > 0.3:
            insights.append("🎯 Current price is 30%+ below starting budget - strong competitive position")
        elif price_reduction < 0.1:
            insights.append("⚠️ Price hasn't dropped much - consider waiting for more bids")
        
        # Time insights
        if time_factor > 24:
            insights.append("⏰ Auction just started - early bids often get better deals")
        elif time_factor < 1:
            insights.append("🔥 Less than 1 hour remaining - final bidding window!")
        
        # Competition insights
        if total_bids < 3:
            insights.append("✨ Low competition - great opportunity to win")
        elif total_bids > 15:
            insights.append("📈 High competition detected - be strategic with your bid")
        
        # Win probability insights
        if win_probability > 0.7:
            insights.append("💪 High win probability - your bid is well-positioned")
        elif win_probability < 0.3:
            insights.append("💡 Consider bidding lower to improve win chances")
        else:
            insights.append("⚖️ Moderate win probability - competitive auction")
        
        # Always add a strategic insight
        insights.append("📊 AI recommendation based on market analysis and bidding patterns")
        
        return insights

# Create a singleton instance
ai_service = AIService()
