require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const userRoutes = require('./routes/userRoutes');
const turfRoutes = require('./routes/turfRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const injuryTipsRoutes = require('./routes/injuryTipsRoutes');
const aiPlayerMatchRoutes = require('./routes/aiPlayerMatchRoutes');
const userregisterRoutes = require('./routes/userregisterRoutes');
const authMiddleware = require('./middlewares/authMiddleware');




const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(express.json());

// Public routes
app.use('/api/users', userRoutes);
app.use('/api/turfs', turfRoutes);
app.use('/api/injury-tips', injuryTipsRoutes);
app.use('/api/ai-player-match', aiPlayerMatchRoutes);
app.use('/api/register', userregisterRoutes);

// Protected routes (require auth)
app.use('/api/bookings', authMiddleware, bookingRoutes);
app.use('/api/payments', authMiddleware, paymentRoutes);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});