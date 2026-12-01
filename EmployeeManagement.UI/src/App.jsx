
import { useState } from "react";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import "./App.css";

function App() {
    const [refreshKey, setRefreshKey] = useState(0);

    const handleEmployeeAdded = () => {
        setRefreshKey((prev) => prev + 1);
    };

    return (
        <div className="container">
            <h1>Employee Management System</h1>

            <EmployeeForm onEmployeeAdded={handleEmployeeAdded} />

            <EmployeeList refreshKey={refreshKey} />
        </div>
    );
}

export default App;
