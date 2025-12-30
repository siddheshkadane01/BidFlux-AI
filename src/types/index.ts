export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller';
  createdAt: string;
}

export interface Auction {
  id: string;
  title: string;
  description: string;
  category: string;
  startingBudget: number;
  currentLowestBid: number;
  buyerId: string;
  buyerName: string;
  status: 'active' | 'completed' | 'cancelled';
  endTime: string;
  createdAt: string;
  winningBid?: Bid;
  totalBids: number;
}

export interface Bid {
  id: string;
  auctionId: string;
  sellerId: string;
  sellerName: string;
  amount: number;
  message?: string;
  createdAt: string;
  isWinning?: boolean;
}

export interface AIPrediction {
  recommendedBudget: {
    min: number;
    max: number;
    optimal: number;
  };
  winProbability: number;
  confidence: number;
  suggestedBidAmount: number;
  insights: string[];
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}
