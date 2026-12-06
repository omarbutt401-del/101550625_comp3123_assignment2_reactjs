require('dotenv').config(); // Load .env variables
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(helmet()); 
app.use(cors()); 
app.use(express.json()); 
app.use(morgan('combined')); 

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 200 
});
app.use(limiter);

app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/employees', require('./routes/employee.routes'));
app.use('/api/health', require('./routes/health.routes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});