
import { useEffect, useState } from "react";
import { getEmployees } from "../services/employeeService";
import AddEmployee from "../components/AddEmployee";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loadEmployees() {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error("Error loading employees:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  const filteredEmployees = employees.filter((emp) =>
    emp.fullName.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <header className="header">
        <h2>Employee Management System</h2>
        <span>Admin Dashboard</span>
      </header>

      <main className="main-content">
        <h1>Dashboard</h1>
        <p>Manage your organization employees.</p>

        <div className="stats-card">
          <h3>Total Employees</h3>
          <h1>{employees.length}</h1>
        </div>

        <section className="employee-section">
          <div className="section-header">
            <h2>Employee List</h2>

            <button onClick={() => setShowForm(true)}>
              + Add Employee
            </button>
          </div>

          {showForm && (
            <AddEmployee
              onEmployeeAdded={() => {
                setShowForm(false);
                loadEmployees();
              }}
              onCancel={() => setShowForm(false)}
            />
          )}

          <input
            type="text"
            placeholder="Search by name or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <p>Loading employees...</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Salary</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.fullName}</td>
                      <td>{emp.email}</td>
                      <td>{emp.department}</td>
                      <td>
                        ₹{emp.salary.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="5">No employees found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default EmployeeDashboard;
