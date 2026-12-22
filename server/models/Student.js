const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  admissionNo: {
    type: String,
    required: true,
    unique: true,  // Assuming the admission number is unique
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true
  },
  dob: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  danceType: {
    type: [String],
    enum: ['WESTERN', 'CLASSICAL', 'DANCE-FIT', 'MUSIC'],
    required: true,
  },
  batchNo: {
    type: String,
    required: true,
  },

  // Address
  colonyName: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  postalCode: {
    type: String,
    required: true,
  },

  // Parent/Guardian Information
  parentName: {
    type: String,
    required: true,
  },
  mobile: {
    type: String,
    required: true,
  },
  parentDesignation: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique:true
  },

  // Fee Details
  classFee: {
    type: Number,
    required: true,
  },
  costumeFee: {
    type: Number,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

module.exports = mongoose.model('Student', StudentSchema);
