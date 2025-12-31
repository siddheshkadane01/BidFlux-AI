import mongoose, { Document, Schema } from 'mongoose';

export interface IBid extends Document {
  auctionId: mongoose.Types.ObjectId;
  sellerId: mongoose.Types.ObjectId;
  amount: number;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

const bidSchema = new Schema<IBid>(
  {
    auctionId: {
      type: Schema.Types.ObjectId,
      ref: 'Auction',
      required: [true, 'Auction ID is required'],
    },
    sellerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Seller ID is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Bid amount is required'],
      min: [0.01, 'Bid amount must be greater than 0'],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [500, 'Message must be less than 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for faster queries
bidSchema.index({ auctionId: 1, createdAt: -1 });
bidSchema.index({ sellerId: 1 });
bidSchema.index({ auctionId: 1, amount: 1 });

export const Bid = mongoose.model<IBid>('Bid', bidSchema);
