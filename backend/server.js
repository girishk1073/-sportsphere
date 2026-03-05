const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',         require('./routes/authRoutes'));
app.use('/api/facilities',   require('./routes/facilityRoutes'));
app.use('/api/tasks',        require('./routes/taskRoutes'));
app.use('/api/performances', require('./routes/performanceRoutes'));

app.get('/', (req, res) => res.send('SportSphere API running'));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));