const express = require('express');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');

const app = express();

connectDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

app.get('/', function (req, res) {
    res.send('Job Tracker API is running');
});

app.listen(5000, function () {
    console.log('Server running on port 5000');
});