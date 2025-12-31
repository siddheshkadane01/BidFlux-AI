import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { Auction } from '../models/auction.model';
import { Bid } from '../models/bid.model';

interface JWTPayload {
  userId: string;
  role: string;
}

interface AuthSocket extends Socket {
  userId?: string;
  role?: string;
}

export const initializeSocketIO = (io: Server) => {
  // Authentication middleware
  io.use((socket: AuthSocket, next) => {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload;
      socket.userId = decoded.userId;
      socket.role = decoded.role;
      next();
    } catch (error) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  // Connection handler
  io.on('connection', (socket: AuthSocket) => {
    console.log(`✅ User connected: ${socket.id} (UserID: ${socket.userId})`);

    // Join auction room
    socket.on('joinAuction', async (auctionId: string) => {
      socket.join(`auction:${auctionId}`);
      console.log(`User ${socket.userId} joined auction ${auctionId}`);
      
      // Send current auction state
      try {
        const auction = await Auction.findById(auctionId)
          .populate('buyerId', 'name email')
          .populate('winningBid');
        
        if (auction) {
          socket.emit('auctionUpdate', auction);
        }
      } catch (error) {
        console.error('Error fetching auction:', error);
      }
    });

    // Leave auction room
    socket.on('leaveAuction', (auctionId: string) => {
      socket.leave(`auction:${auctionId}`);
      console.log(`User ${socket.userId} left auction ${auctionId}`);
    });

    // Place bid (real-time)
    socket.on('placeBid', async (data: { auctionId: string; amount: number }) => {
      try {
        const { auctionId, amount } = data;

        // Validate seller role
        if (socket.role !== 'seller') {
          socket.emit('error', { message: 'Only sellers can place bids' });
          return;
        }

        // Find auction
        const auction = await Auction.findById(auctionId);
        if (!auction) {
          socket.emit('error', { message: 'Auction not found' });
          return;
        }

        // Validate auction status
        if (auction.status !== 'active') {
          socket.emit('error', { message: 'Auction is not active' });
          return;
        }

        // Validate bid amount (must be lower than current lowest)
        if (amount >= auction.currentLowestBid) {
          socket.emit('error', { 
            message: `Bid must be lower than current lowest bid (${auction.currentLowestBid})` 
          });
          return;
        }

        // Create bid
        const bid = await Bid.create({
          auctionId,
          sellerId: socket.userId,
          amount,
        });

        await bid.populate('sellerId', 'name email');

        // Update auction
        auction.currentLowestBid = amount;
        auction.winningBid = bid._id;
        await auction.save();

        // Broadcast to all users in auction room
        io.to(`auction:${auctionId}`).emit('newBid', {
          bid,
          auction: {
            id: auction._id,
            currentLowestBid: auction.currentLowestBid,
          },
        });

        console.log(`New bid placed: ${amount} by user ${socket.userId} in auction ${auctionId}`);
      } catch (error) {
        console.error('Error placing bid:', error);
        socket.emit('error', { message: 'Failed to place bid' });
      }
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });

  return io;
};
