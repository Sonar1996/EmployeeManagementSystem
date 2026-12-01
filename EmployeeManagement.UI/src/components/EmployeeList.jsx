
import { useEffect, useState } from "react";

import {
    getEmployees,
    deleteEmployee,
    updateEmployee
} from "../services/employeeService";

function EmployeeList({ refreshKey }) {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [editingEmployee, setEditingEmployee] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    // GET: Load all employees
    const loadEmployees = async () => {
        try {
            setError("");

            const data = await getEmployees();

            setEmployees(data);
        }
        catch (error) {
            setError("Unable to load employees. Please check the API.");
            console.error("GET Error:", error);
        }
        finally {
            setLoading(false);
        }
    };

    // Load employees when component loads or refreshKey changes
    useEffect(() => {
        loadEmployees();
    }, [refreshKey]);

    // Open Edit Employee Form
    const handleEdit = (employee) => {

        setEditingEmployee(employee);

        setFormData({
            name: employee.name,
            email: employee.email,
            department: employee.department,
            salary: employee.salary
        });
    };

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // PUT: Update Employee
    const handleUpdate = async (e) => {

        e.preventDefault();

        if (!editingEmployee) return;

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.department.trim() ||
            formData.salary === "" ||
            !Number.isFinite(Number(formData.salary)) ||
            Number(formData.salary) < 0
        ) {
            alert("Please enter valid employee details.");
            return;
        }

        try {

            await updateEmployee(editingEmployee.id, {
                id: editingEmployee.id,
                name: formData.name.trim(),
                email: formData.email.trim(),
                department: formData.department.trim(),
                salary: Number(formData.salary)
            });

            alert("Employee updated successfully!");

            setEditingEmployee(null);

            await loadEmployees();

        }
        catch (error) {

            console.error("PUT Error:", error);

            alert(
                error.response?.data ||
                "Unable to update employee. Please check the API."
            );
        }
    };

    // Cancel Edit
    const handleCancel = () => {

        setEditingEmployee(null);

        setFormData({
            name: "",
            email: "",
            department: "",
            salary: ""
        });
    };

    // DELETE: Delete Employee
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {

            await deleteEmployee(id);

            alert("Employee deleted successfully!");

            await loadEmployees();

        }
        catch (error) {

            console.error("DELETE Error:", error);

            alert("Unable to delete employee.");
        }
    };

    if (loading) {
        return <p>Loading employees...</p>;
    }

    return (
        <div className="employee-list">

            <h2>Employee List</h2>

            {error && (
                <p style={{ color: "red" }}>
                    {error}
                </p>
            )}

            {/* EDIT EMPLOYEE FORM */}

            {editingEmployee && (

                <div className="edit-form">

                    <h3>Edit Employee</h3>

                    <form onSubmit={handleUpdate}>

                        <input
                            type="text"
                            name="name"
                            placeholder="Employee Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="department"
                            placeholder="Department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="number"
                            name="salary"
                            placeholder="Salary"
                            value={formData.salary}
                            onChange={handleChange}
                            min="0"
                            required
                        />

                        <button type="submit">
                            Update Employee
                        </button>

                        <button
                            type="button"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                    </form>

                </div>
            )}

            {/* EMPLOYEE TABLE */}

            <table border="1" cellPadding="10" width="100%">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {employees.length === 0 ? (

                        <tr>
                            <td colSpan="6">
                                No employees found
                            </td>
                        </tr>

                    ) : (

                        employees.map((employee) => (

                            <tr key={employee.id}>

                                <td>{employee.id}</td>

                                <td>{employee.name}</td>

                                <td>{employee.email}</td>

                                <td>{employee.department}</td>

                                <td>{employee.salary}</td>

                                <td>

                                    <button
                                        onClick={() => handleEdit(employee)}
                                    >
                                        Edit
                                    </button>

                                    {" "}

                                    <button
                                        onClick={() => handleDelete(employee.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;
