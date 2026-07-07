const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  
  position: {
    type: String,
    required: true
  },

  status: {
    type: String,
    required: true,
    default: 'Applied'
  },

  location: {
    type: String
  },

  salary: {
    type: Number
  },

  appliedDate: {
    type: Date,
    default: Date.now
  },

  notes: {
    type: String
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

module.exports = mongoose.model('Job', jobSchema);