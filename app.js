const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo'); 
const cookieParser = require('cookie-parser');
// dùng để lưu session vào MongoDB
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/sessionAuth', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error(err));

// Session middleware
app.use(session({
  secret: 'mysecret',          // 👉 bạn nên để trong .env
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: 'mongodb://127.0.0.1:27017/sessionAuth',
    collectionName: 'sessions'
  }),
  cookie: { 
    maxAge: 1000 * 60 * 60,    // 1h
    httpOnly: true             // chỉ cho server đọc, bảo mật hơn
  }
}));

// Routes
app.use('/auth', authRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
