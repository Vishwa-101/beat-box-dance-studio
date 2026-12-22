require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');
const  isAuthorized = require('./routes/isAuthorized');
const connectDB = require('./config/db');
const { initializeAdmin } = require('./controllers/authController');
const studentRoutes = require('./routes/studentRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const scheduleMonthlyTransactions = require('./utils/scheduleTransactions');
const whatsappRoutes = require('./routes/whatsappRoutes');
const { protectRoute } = require('./middleware/authUser.middleware');
const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigin = (process.env.CLIENT_URL || 'http://localhost:3000').replace(/\/$/, '');
app.use(cors({
  origin: allowedOrigin,
  credentials: true, // Allow cookies to be sent with requests
}));
app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/students', protectRoute, studentRoutes);
app.use('/api/transactions', protectRoute, transactionRoutes);
app.use('/api/whatsapp', protectRoute, whatsappRoutes);
app.use('/api', protectRoute, isAuthorized);

connectDB().then(async () => {
  await initializeAdmin();
  scheduleMonthlyTransactions();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});