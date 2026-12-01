
import { useState } from "react";
import { addEmployee } from "../services/employeeService";

function EmployeeForm({ onEmployeeAdded }) {
    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addEmployee({
                ...employee,
                salary: Number(employee.salary)
            });

            alert("Employee added successfully!");

            setEmployee({
                name: "",
                email: "",
                department: "",
                salary: ""
            });

            onEmployeeAdded();
        } catch (error) {
            alert("Unable to add employee.");
            console.error(error);
        }
    };

    return (
        <div>
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={employee.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={employee.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={employee.salary}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Employee</button>
            </form>
        </div>
    );
}

export default EmployeeForm;
