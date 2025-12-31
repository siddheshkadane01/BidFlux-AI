import mongoose, { Document, Schema } from 'mongoose';

export interface IAuction extends Document {
  title: string;
  description: string;
  category: string;
  startingBudget: number;
  currentLowestBid: number;
  buyerId: mongoose.Types.ObjectId;
  status: 'active' | 'completed' | 'cancelled';
  endTime: Date;
  winningBid?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const auctionSchema = new Schema<IAuction>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title must be less than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [1000, 'Description must be less than 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    startingBudget: {
      type: Number,
      required: [true, 'Starting budget is required'],
      min: [1, 'Starting budget must be at least 1'],
    },
    currentLowestBid: {
      type: Number,
      required: true,
    },
    buyerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Buyer ID is required'],
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
    endTime: {
      type: Date,
      required: [true, 'End time is required'],
    },
    winningBid: {
      type: Schema.Types.ObjectId,
      ref: 'Bid',
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
auctionSchema.index({ status: 1, endTime: 1 });
auctionSchema.index({ buyerId: 1 });
auctionSchema.index({ category: 1, status: 1 });

// Virtual for checking if auction has ended
auctionSchema.virtual('hasEnded').get(function () {
  return new Date() > this.endTime;
});

export const Auction = mongoose.model<IAuction>('Auction', auctionSchema);
