const mongoose = require('mongoose');

function connectDB() {
  mongoose
    .connect('mongodb://127.0.0.1:27017/jobtracker')
    .then(function () {
      console.log('MongoDB Connected');
    })
    .catch(function (error) {
      console.log('MongoDB connection error:', error);  
    });  
}

module.exports = connectDB;