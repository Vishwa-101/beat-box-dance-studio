import React, { useState, useEffect } from 'react';
import { MdEditSquare } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import LoadingSpinner from './utils/LoadingCom'; // Assuming this component exists
import { IoIosSave } from "react-icons/io";
import { MdCancel } from "react-icons/md";
import Navbar from './utils/Navbar'; // Assuming this component exists
import { API_BASE_URL as SERVER_URL } from '../config';

const API_BASE_URL = `${SERVER_URL}/api/students`;

function Data() {
    const navigate = useNavigate();
    const [students, setStudents] = useState([]);
    const [newStudent, setNewStudent] = useState({
        admissionNo: '',
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        danceType: [],
        batchNo: '',
        colonyName: '',
        area: '',
        city: '',
        postalCode: '',
        parentName: '',
        mobile: '',
        parentDesignation: '',
        email: '',
        classFee: '',
        costumeFee: '',
        isActive: true,
    });
    const [editingIndex, setEditingIndex] = useState(-1);
    const [showAddStudent, setShowAddStudent] = useState(false);
    const [editStudent, setEditStudent] = useState({
        _id: '', // Include the ID for updates
        admissionNo: '',
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        danceType: [],
        batchNo: '',
        colonyName: '',
        area: '',
        city: '',
        postalCode: '',
        parentName: '',
        mobile: '',
        parentDesignation: '',
        email: '',
        classFee: '',
        costumeFee: '',
        isActive: true,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAdding, setIsAdding] = useState(false); // New state for add operation
    const [isSavingEdit, setIsSavingEdit] = useState(false); // New state for edit operation
    const [isDeleting, setIsDeleting] = useState(false); // New state for delete operation
    const [searchTerm, setSearchTerm] = useState(''); // New state for search term


    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(
                API_BASE_URL,
                {
                    withCredentials: true
                }
            );
            const data = response.data;
            setStudents(data);
            console.log(data);
        } catch (err) {
            // Check for 401 Unauthorized specifically
            if (err.response && err.response.status === 401) {
                toast.error('Unauthorized User. Please sign in.', {
                    duration: 5000,
                    position: 'top-center',
                });
                navigate("/"); // Redirect to login/signin page
            } else {
                setError(err.message);
                toast.error(`Error fetching students: ${err.message}`, {
                    duration: 5000,
                    position: 'top-center',
                });
                console.error("Error fetching students:", err);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (event) => {
        const { name, value, type, checked } = event.target;

        if (name === 'danceType') {
            const selectedOptions = Array.from(event.target.selectedOptions).map(option => option.value);
            setNewStudent({
                ...newStudent,
                [name]: selectedOptions,
            });
        } else {
            setNewStudent({
                ...newStudent,
                [name]: type === 'checkbox' ? checked : value,
            });
        }
    };

    const handleAddStudent = async (event) => {
        event.preventDefault();
        setIsAdding(true); // Set loading state for adding

        // Basic validation for required fields
        const requiredFields = [
            'admissionNo', 'firstName', 'lastName', 'dob', 'gender', 'danceType',
            'batchNo', 'colonyName', 'area', 'city', 'postalCode', 'parentName',
            'mobile', 'parentDesignation', 'email', 'classFee', 'costumeFee'
        ];

        for (const field of requiredFields) {
            if (field === 'danceType' && newStudent[field].length === 0) {
                toast.error('Dance Type is required', { duration: 3000, position: 'top-center' });
                setIsAdding(false);
                return;
            }
            if (!newStudent[field] && newStudent[field] !== 0) { // Also check for 0 for number fields
                toast.error(`${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1').trim()} is required`, {
                    duration: 3000,
                    position: 'top-center',
                });
                setIsAdding(false);
                return;
            }
        }

        try {
            const response = await axios.post(
                API_BASE_URL,
                {
                    ...newStudent,
                    name: `${newStudent.firstName} ${newStudent.lastName}`
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    withCredentials: true
                }
            );

            const data = response.data;

            if (response.status === 201 && data.message === "Student added successfully") {
                setStudents([...students, data.student]);
                setNewStudent({ // Reset form fields
                    admissionNo: '', firstName: '', lastName: '', dob: '', gender: '', danceType: [],
                    batchNo: '', colonyName: '', area: '', city: '', postalCode: '', parentName: '',
                    mobile: '', parentDesignation: '', email: '', classFee: '', costumeFee: '', isActive: true
                });
                setShowAddStudent(false); // Hide the add form
                toast.success(data.message, {
                    duration: 3000,
                    position: 'top-center',
                });
            } else {
                toast.error(data.message || 'Failed to add student.', {
                    duration: 3000,
                    position: 'top-center',
                });
            }

        } catch (err) {
            // setError(err.message);
            console.error("Error adding student:", err.response ? err.response.data : err);
            toast.error(err.response?.data?.message || 'Error in Adding Student', {
                duration: 5000,
                position: 'top-center',
            });
        } finally {
            setIsAdding(false); // Reset loading state
        }
    };

    const handleDeleteStudent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student? This action cannot be undone.")) {
            return; // User cancelled
        }

        setIsDeleting(true); // Set loading state for deleting

        try {
            const response = await axios.delete(`${API_BASE_URL}/${id}`, {
                withCredentials: true
            });
            if (response.status === 200) { // Assuming a 200 OK for successful deletion
                setStudents(students.filter(student => student._id !== id));
                toast.success('Student Deleted Successfully', {
                    duration: 3000,
                    position: 'top-center',
                });
            } else {
                toast.error(response.data.message || 'Failed to delete student.', {
                    duration: 3000,
                    position: 'top-center',
                });
            }
        } catch (err) {
            // setError(err.message);
            console.error("Error deleting student:", err.response ? err.response.data : err);
            toast.error(err.response?.data?.message || 'Error in Deleting Student', {
                duration: 3000,
                position: 'top-center',
            });
        } finally {
            setIsDeleting(false); // Reset loading state
        }
    };

    const handleEdit = (index, student) => {
        setEditingIndex(index);
        // Format date for input type="date" (YYYY-MM-DD)
        setEditStudent({ ...student, dob: student.dob ? new Date(student.dob).toISOString().split('T')[0] : '' });
    };

    const handleEditInputChange = (event) => {
        const { name, value, type, checked } = event.target;

        if (name === 'danceType') {
            const selectedOptions = Array.from(event.target.selectedOptions).map(option => option.value);
            setEditStudent({
                ...editStudent,
                [name]: selectedOptions,
            });
        } else {
            setEditStudent({
                ...editStudent,
                [name]: type === 'checkbox' ? checked : value,
            });
        }
    };

    const handleSaveEdit = async () => {
        setIsSavingEdit(true); // Set loading state for saving edit

        try {
            const response = await axios.put(
                `${API_BASE_URL}/${editStudent._id}`,
                {
                    ...editStudent,
                    name: `${editStudent.firstName} ${editStudent.lastName}`
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    withCredentials: true
                }
            );
            const updatedStudent = response.data.student;
            if (response.status === 200) {
                const updatedStudents = students.map(student=>
                    student._id === updatedStudent._id ? updatedStudent : student
                );
                setStudents(updatedStudents);
                setEditingIndex(-1); // Exit edit mode
                toast.success('Student Edited Successfully', {
                    duration: 3000,
                    position: 'top-center',
                });
            } else {
                toast.error(response.data.message || 'Failed to update student.', {
                    duration: 3000,
                    position: 'top-center',
                });
            }
        } catch (err) {
            // setError(err.message);
            console.error("Error updating student:", err.response ? err.response.data : err);
            toast.error(err.response?.data?.message || 'Error in Editing Student', {
                duration: 3000,
                position: 'top-center',
            });
        } finally {
            setIsSavingEdit(false); // Reset loading state
        }
    };

    const handleCancelEdit = () => {
        setEditingIndex(-1);
    };

    const handleCancelAdd = () => {
        setShowAddStudent(false);
        setNewStudent({ // Clear form fields
            admissionNo: '', firstName: '', lastName: '', dob: '', gender: '', danceType: [],
            batchNo: '', colonyName: '', area: '', city: '', postalCode: '', parentName: '',
            mobile: '', parentDesignation: '', email: '', classFee: '', costumeFee: '', isActive: true
        });
    }

    // Function to handle search term changes
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    // Filter students based on search term
    // Filter students based on search term
    const filteredStudents = students.filter(student => {
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        return (
            (student.firstName?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.lastName?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.admissionNo?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.batchNo?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.parentName?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.mobile?.includes(lowerCaseSearchTerm) || '') || // mobile can be a number, ensure it's a string for includes
            (student.email?.toLowerCase() || '').includes(lowerCaseSearchTerm) ||
            (student.danceType && student.danceType.some(type => (type?.toLowerCase() || '').includes(lowerCaseSearchTerm)))
        );
    });

    if (loading) {
        return <LoadingSpinner />;
    }

    if (error && !loading) { // Only show error if not loading initially
        return <div className="container mt-5 text-center text-danger"><h3>Error: {error}</h3></div>;
    }

    return (
        <div className="container-fluid bg-light ">
            <Navbar />

            <div className="container mt-4 min-vh-100">
                {!showAddStudent && (
                    <div className="card shadow-sm p-0 my-3">
                        <button className="btn btn-primary w-100" onClick={() => setShowAddStudent(true)}>Add New Student</button>
                    </div>
                )}

                {showAddStudent && (
                    <div className="card shadow-sm p-5 my-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <div style={{ flex: 1, textAlign: 'center' }}>
                                <h2 className="mb-0">Add New Student</h2>
                            </div>
                            <button className="btn btn-danger m-0 p-0" onClick={handleCancelAdd} style={{ position: 'absolute', right: 50 }}>
                                <MdCancel size={36} />
                            </button>
                        </div>
                        <form onSubmit={handleAddStudent} className="mb-4">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="admissionNo" className="form-label">Admission No.</label>
                                    <input type="text" className="form-control" id="admissionNo" name="admissionNo" value={newStudent.admissionNo} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="firstName" className="form-label">First Name</label>
                                    <input type="text" className="form-control" id="firstName" name="firstName" value={newStudent.firstName} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="lastName" className="form-label">Last Name</label>
                                    <input type="text" className="form-control" id="lastName" name="lastName" value={newStudent.lastName} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="dob" className="form-label">Date of Birth</label>
                                    <input type="date" className="form-control" id="dob" name="dob" value={newStudent.dob} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="gender" className="form-label">Gender</label>
                                    <select className="form-select" id="gender" name="gender" value={newStudent.gender} onChange={handleInputChange} required>
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="danceType" className="form-label">Dance Type(s)</label>
                                    <select multiple className="form-select" id="danceType" name="danceType" value={newStudent.danceType} onChange={handleInputChange} required>
                                        <option value="WESTERN">WESTERN</option>
                                        <option value="CLASSICAL">CLASSICAL</option>
                                        <option value="DANCE-FIT">DANCE-FIT</option>
                                        <option value="MUSIC">MUSIC</option>
                                    </select>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="batchNo" className="form-label">Batch No.</label>
                                    <input type="text" className="form-control" id="batchNo" name="batchNo" value={newStudent.batchNo} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="colonyName" className="form-label">Colony Name</label>
                                    <input type="text" className="form-control" id="colonyName" name="colonyName" value={newStudent.colonyName} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="area" className="form-label">Area</label>
                                    <input type="text" className="form-control" id="area" name="area" value={newStudent.area} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="city" className="form-label">City</label>
                                    <input type="text" className="form-control" id="city" name="city" value={newStudent.city} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="postalCode" className="form-label">Postal Code</label>
                                    <input type="text" className="form-control" id="postalCode" name="postalCode" value={newStudent.postalCode} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="parentName" className="form-label">Parent/Guardian Name</label>
                                    <input type="text" className="form-control" id="parentName" name="parentName" value={newStudent.parentName} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="mobile" className="form-label">Mobile</label>
                                    <input type="tel" className="form-control" id="mobile" name="mobile" value={newStudent.mobile} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="parentDesignation" className="form-label">Parent Designation</label>
                                    <input type="text" className="form-control" id="parentDesignation" name="parentDesignation" value={newStudent.parentDesignation} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input type="email" className="form-control" id="email" name="email" value={newStudent.email} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="classFee" className="form-label">Class Fee</label>
                                    <input type="number" className="form-control" id="classFee" name="classFee" value={newStudent.classFee} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="costumeFee" className="form-label">Costume Fee</label>
                                    <input type="number" className="form-control" id="costumeFee" name="costumeFee" value={newStudent.costumeFee} onChange={handleInputChange} required />
                                </div>
                                <div className="col-md-6 mb-3 form-check d-flex align-items-center">
                                    <input type="checkbox" className="form-check-input me-2" id="isActive" name="isActive" checked={newStudent.isActive} onChange={handleInputChange} />
                                    <label className="form-check-label" htmlFor="isActive">Active Student</label>
                                </div>
                            </div>
                            <button type="submit" className="btn btn-primary w-100" disabled={isAdding}>
                                {isAdding ? 'Adding...' : 'Add Student'}
                            </button>
                        </form>
                    </div>
                )}

                <h2 className='my-3 text-center'>List of Students</h2>

                {/* Search Input Field */}
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search students by name, admission no., batch, parent, mobile, email or dance type..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>

                {filteredStudents.length === 0 ? (
                    <p className="text-center">No students found matching your search.</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-striped table-hover">
                            <thead>
                                <tr>
                                    <th>Admission No.</th>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>DOB</th>
                                    <th>Gender</th>
                                    <th>Dance Type(s)</th>
                                    <th>Batch No.</th>
                                    <th>Colony</th>
                                    <th>Area</th>
                                    <th>City</th>
                                    <th>Postal Code</th>
                                    <th>Parent Name</th>
                                    <th>Mobile</th>
                                    <th>Parent Designation</th>
                                    <th>Email</th>
                                    <th>Class Fee</th>
                                    <th>Costume Fee</th>
                                    <th>Status</th>
                                    <th colSpan="2" className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((student, index) => (
                                    <tr key={student._id}>
                                        {editingIndex === index ? (
                                            <>
                                                {/* Apply minWidth to ensure input fields are visible */}
                                                <td style={{ minWidth: '120px' }}><input type="text" className="form-control" name="admissionNo" value={editStudent.admissionNo} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}><input type="text" className="form-control" name="firstName" value={editStudent.firstName} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}><input type="text" className="form-control" name="lastName" value={editStudent.lastName} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '150px' }}><input type="date" className="form-control" name="dob" value={editStudent.dob} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}>
                                                    <select className="form-select" name="gender" value={editStudent.gender} onChange={handleEditInputChange}>
                                                        <option value="Male">Male</option>
                                                        <option value="Female">Female</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </td>
                                                <td style={{ minWidth: '150px' }}>
                                                    <select multiple className="form-select" name="danceType" value={editStudent.danceType} onChange={handleEditInputChange}>
                                                        <option value="WESTERN">WESTERN</option>
                                                        <option value="CLASSICAL">CLASSICAL</option>
                                                        <option value="DANCE-FIT">DANCE-FIT</option>
                                                        <option value="MUSIC">MUSIC</option>
                                                    </select>
                                                </td>
                                                <td style={{ minWidth: '100px' }}><input type="text" className="form-control" name="batchNo" value={editStudent.batchNo} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '150px' }}><input type="text" className="form-control" name="colonyName" value={editStudent.colonyName} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '100px' }}><input type="text" className="form-control" name="area" value={editStudent.area} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '100px' }}><input type="text" className="form-control" name="city" value={editStudent.city} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}><input type="text" className="form-control" name="postalCode" value={editStudent.postalCode} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '150px' }}><input type="text" className="form-control" name="parentName" value={editStudent.parentName} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}><input type="tel" className="form-control" name="mobile" value={editStudent.mobile} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '150px' }}><input type="text" className="form-control" name="parentDesignation" value={editStudent.parentDesignation} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '180px' }}><input type="email" className="form-control" name="email" value={editStudent.email} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '100px' }}><input type="number" className="form-control" name="classFee" value={editStudent.classFee} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '120px' }}><input type="number" className="form-control" name="costumeFee" value={editStudent.costumeFee} onChange={handleEditInputChange} /></td>
                                                <td style={{ minWidth: '100px' }}>
                                                    <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id={`editIsActive-${index}`} name="isActive" checked={editStudent.isActive} onChange={handleEditInputChange} />
                                                        <label className="form-check-label" htmlFor={`editIsActive-${index}`}>{editStudent.isActive ? 'Active' : 'Inactive'}</label>
                                                    </div>
                                                </td>
                                                <td style={{ minWidth: '60px' }}> {/* Adjusted width for buttons */}
                                                    <button className="btn btn-sm btn-success me-2 px-0 py-0" onClick={() => handleSaveEdit(index)} disabled={isSavingEdit}>
                                                        {isSavingEdit ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : <IoIosSave size={32} />}
                                                    </button>
                                                </td>
                                                <td style={{ minWidth: '60px' }}> {/* Adjusted width for buttons */}
                                                    <button className="btn btn-sm btn-secondary px-0 py-0" onClick={handleCancelEdit} disabled={isSavingEdit}>
                                                        <MdCancel size={32} />
                                                    </button>
                                                </td>
                                            </>
                                        ) : (
                                            <>
                                                <td>{student.admissionNo}</td>
                                                <td>{student.firstName}</td>
                                                <td>{student.lastName}</td>
                                                <td>{new Date(student.dob).toLocaleDateString()}</td>
                                                <td>{student.gender}</td>
                                                <td>{student.danceType.join(', ')}</td>
                                                <td>{student.batchNo}</td>
                                                <td>{student.colonyName}</td>
                                                <td>{student.area}</td>
                                                <td>{student.city}</td>
                                                <td>{student.postalCode}</td>
                                                <td>{student.parentName}</td>
                                                <td>{student.mobile}</td>
                                                <td>{student.parentDesignation}</td>
                                                <td>{student.email}</td>
                                                <td>{student.classFee}</td>
                                                <td>{student.costumeFee}</td>
                                                <td>
                                                    <span className={student.isActive ? 'text-success' : 'text-danger'}>
                                                        {student.isActive ? 'Active' : 'Inactive'}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button className="btn btn-sm btn-primary me-2 px-2 py-1" onClick={() => handleEdit(index, student)}><MdEditSquare size={20} /></button>
                                                </td>
                                                <td>
                                                    <button className="btn btn-sm btn-danger px-2 py-1" onClick={() => handleDeleteStudent(student._id)} disabled={isDeleting}>
                                                        {isDeleting ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> : <RiDeleteBin6Fill size={20} />}
                                                    </button>
                                                </td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Data;