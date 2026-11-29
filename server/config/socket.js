const { Server } = require('socket.io');

let io;
const onlineUsers = new Map();

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.CLIENT_URL || 'http://localhost:5173',
            credentials: true,
        },
    });

    io.on('connection', (socket) => {
        console.log(`[Socket Connected]: ${socket.id}`);

        socket.on('addUser', (userId) => {
            if (!userId) return;

            onlineUsers.set(userId.toString(), socket.id);
            io.emit('getOnlineUsers', Array.from(onlineUsers.keys()));
        });

        socket.on('sendMessage', ({ senderId, receiverId, text, conversationId, fileUrl }) => {
            const receiverSocketId = onlineUsers.get(receiverId?.toString());
            if (receiverSocketId) {
                io.to(receiverSocketId).emit('getMessage', {
                    senderId,
                    text,
                    conversationId,
                    fileUrl,
                    createdAt: new Date(),
                });
            }
        });

        socket.on('typing', ({ receiverId, isTyping }) => {
            const receiverSocketId = onlineUsers.get(receiverId?.toString());
            if (receiverSocketId) {
                io.to(receiverSocketId).emit('userTyping', { isTyping });
            }
        });

        socket.on('disconnect', () => {
            for (const [userId, socketId] of onlineUsers.entries()) {
                if (socketId === socket.id) {
                    onlineUsers.delete(userId);
                    break;
                }
            }
            io.emit('getOnlineUsers', Array.from(onlineUsers.keys()));
            console.log(`[Socket Disconnected]: ${socket.id}`);
        });
    });
    
    return io;
};

module.exports = { initSocket };