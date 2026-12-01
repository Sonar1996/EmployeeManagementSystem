
import axios from "axios";

const API_URL = "https://localhost:7285/api/Employees";

// GET: Get all employees
export const getEmployees = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// GET: Get employee by ID
export const getEmployeeById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// POST: Add employee
export const addEmployee = async (employee) => {
    const response = await axios.post(API_URL, employee);
    return response.data;
};

// PUT: Update employee
export const updateEmployee = async (id, employee) => {
    const response = await axios.put(`${API_URL}/${id}`, employee);
    return response.data;
};

// DELETE: Delete employee
export const deleteEmployee = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
