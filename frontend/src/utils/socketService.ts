import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

class SocketService {
  private socket: Socket | null = null;

  connect(token: string) {
    if (this.socket?.connected) {
      console.log('Socket already connected');
      return;
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      console.log('✅ Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Join an auction room
  joinAuction(auctionId: string) {
    this.socket?.emit('joinAuction', auctionId);
  }

  // Leave an auction room
  leaveAuction(auctionId: string) {
    this.socket?.emit('leaveAuction', auctionId);
  }

  // Listen for new bids
  onNewBid(callback: (bid: any) => void) {
    this.socket?.on('newBid', callback);
  }

  // Listen for auction updates
  onAuctionUpdate(callback: (auction: any) => void) {
    this.socket?.on('auctionUpdate', callback);
  }

  // Listen for auction end
  onAuctionEnd(callback: (data: any) => void) {
    this.socket?.on('auctionEnd', callback);
  }

  // Place a bid
  placeBid(data: { auctionId: string; amount: number }) {
    this.socket?.emit('placeBid', data);
  }

  // Remove listeners
  off(event: string) {
    this.socket?.off(event);
  }

  isConnected() {
    return this.socket?.connected || false;
  }
}

// Export singleton instance
export const socketService = new SocketService();
