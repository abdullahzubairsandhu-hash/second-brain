// server/index.js
require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Create server + socket.io
const server = http.createServer(app);
const { Server } = require('socket.io');

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

// Socket setup
io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);

  socket.on('join', (userId) => {
    socket.join(userId);
  });

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected');
  });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/notes', require('./routes/notesRoutes'));
app.use('/api/tasks', require('./routes/tasksRoutes'));
app.use('/api/snippets', require('./routes/snippetsRoutes'));
app.use('/api/bookmarks', require('./routes/bookmarksRoutes'));
app.use('/api/projects', require('./routes/projectsRoutes'));
app.use('/api/habits', require('./routes/habitsRoutes'));
app.use('/api/settings', require('./routes/settingsRoutes'));
app.use('/api/goals', require('./routes/goalsRoutes'));
app.use('/api/interview-qa', require('./routes/interviewQARoutes'));

// Cron job (notifications)
require('./cron/reminderCron')(io);

app.get('/', (req, res) => {
  res.send('Second Brain API running...');
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
