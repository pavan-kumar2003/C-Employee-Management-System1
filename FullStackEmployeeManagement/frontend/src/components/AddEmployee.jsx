
import { useState } from "react";
import { createEmployee } from "../services/employeeService";

function AddEmployee({ onEmployeeAdded, onCancel }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    department: "",
    salary: "",
    dateOfJoining: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await createEmployee({
        ...formData,
        salary: Number(formData.salary),
        dateOfJoining: new Date(
          formData.dateOfJoining
        ).toISOString()
      });

      onEmployeeAdded();
    } catch (error) {
      setError("Unable to add employee. Please try again.");
    }
  }

  return (
    <div className="form-card">
      <h2>Add New Employee</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          name="salary"
          type="number"
          placeholder="Salary"
          min="0"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <input
          name="dateOfJoining"
          type="date"
          value={formData.dateOfJoining}
          onChange={handleChange}
          required
        />

        <button type="submit">Save Employee</button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
