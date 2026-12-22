const Student = require('../models/Student');
const Transaction=require('../models/Transaction')

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add a new student
exports.addStudent = async (req, res) => {
  const {
    admissionNo,
    firstName,
    lastName,
    dob,
    gender,
    danceType,
    batchNo,
    colonyName,
    area,
    city,
    postalCode,
    parentName,
    mobile,
    parentDesignation,
    email,
    classFee,
    costumeFee,
    isActive
  } = req.body;

  // Validate required fields
  if (
    !admissionNo || !firstName || !lastName || !dob || !gender || !danceType || !batchNo ||
    !colonyName || !area || !city || !postalCode ||
    !parentName || !mobile || !parentDesignation || !email ||
    classFee === undefined || costumeFee === undefined
  ) {
    return res.status(400).json({ message: 'All required fields must be filled.' });
  }

  // Validate date of birth (dob) format
  if (isNaN(Date.parse(dob))) {
    return res.status(400).json({ message: 'Invalid date of birth format. Please use a valid date string.' });
  }

  // Basic email format validation (optional, but recommended)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  // Basic mobile number validation (optional)
  const mobileRegex = /^\d{10}$/; // Assumes a 10-digit mobile number
  if (!mobileRegex.test(mobile)) {
    return res.status(400).json({ message: 'Invalid mobile number format. Must be 10 digits.' });
  }

  try {
    // Check for existing admission number or email
    const existingStudent = await Student.findOne({
      $or: [{ admissionNo }, { email }]
    });

    if (existingStudent) {
      if (existingStudent.admissionNo === admissionNo) {
        return res.status(409).json({ message: 'Admission number already exists.' });
      }
      if (existingStudent.email === email) {
        return res.status(409).json({ message: 'Email already exists.' });
      }
    }

    const name = firstName + ' ' + lastName; // Added space for better readability

    // Create new student
    const student = new Student({
      admissionNo,
      firstName,
      lastName,
      name, // Combined name field
      dob,
      gender,
      danceType,
      batchNo,
      colonyName,
      area,
      city,
      postalCode,
      parentName,
      mobile,
      parentDesignation,
      email,
      classFee,
      costumeFee,
      isActive: isActive !== undefined ? isActive : true // Default to true if not provided
    });

    const newStudent = await student.save();

    res.status(201).json({ message: 'Student added successfully', student: newStudent });
  } catch (error) {
    console.error('Error adding student:', error); // More specific error logging
    res.status(500).json({ message: 'Internal Server Error. Please try again later.' });
  }
};


// Get a single student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a student by ID
exports.updateStudent = async (req, res) => {
  try {
    // Optional: Add specific validation for fields that can be updated here
    // For example, if 'dob' is being updated, validate its format:
    if (req.body.dob && isNaN(Date.parse(req.body.dob))) {
      return res.status(400).json({ message: 'Invalid date of birth format for update.' });
    }
    // If 'email' is being updated, validate its format:
    if (req.body.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(req.body.email)) {
        return res.status(400).json({ message: 'Invalid email format for update.' });
      }
      // Also check for email uniqueness during update, excluding the current student's own email
      const existingStudentWithEmail = await Student.findOne({ email: req.body.email, _id: { $ne: req.params.id } });
      if (existingStudentWithEmail) {
        return res.status(409).json({ message: 'Email already exists for another student.' });
      }
    }
    // If 'admissionNo' is being updated, validate its uniqueness
    if (req.body.admissionNo) {
      const existingStudentWithAdmissionNo = await Student.findOne({ admissionNo: req.body.admissionNo, _id: { $ne: req.params.id } });
      if (existingStudentWithAdmissionNo) {
        return res.status(409).json({ message: 'Admission number already exists for another student.' });
      }
    }

    // Automatically update the 'name' field if firstName or lastName are provided
    if (req.body.firstName || req.body.lastName) {
      const currentStudent = await Student.findById(req.params.id);
      if (currentStudent) {
        const newFirstName = req.body.firstName || currentStudent.firstName;
        const newLastName = req.body.lastName || currentStudent.lastName;
        req.body.name = newFirstName + ' ' + newLastName;
      }
    }


    const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); // runValidators ensures schema validators run on update
    
    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found.' });
    }
    res.json({ message: 'Student updated successfully', student: updatedStudent });
  } catch (error) {
    console.error('Error updating student:', error); // More specific error logging
    // Mongoose validation errors will often have a 'name' of 'ValidationError'
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Internal Server Error. Please try again later.' });
  }
};

// Delete a student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Delete all transactions associated with the student
    await Transaction.deleteMany({ studentId: req.params.id });

    res.json({ message: 'Student and related transactions deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
