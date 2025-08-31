'use client';

import { Employee } from "../types/employee";
import { deleteEmployee } from "../api/employee";
import '../styles/EmployeeList.css';

type Props = {
    employees: Employee[];
    onDelete: () => void;
    setShowForm: (value: 0 | 1 | 2) => void;
    setSelectedEmployee: (value: Employee | null) => void;
};

export default function EmployeeList({ employees, onDelete, setShowForm, setSelectedEmployee }: Props) {
    const handleDelete = async (id: number) => {
        if (!confirm("Delete this employee?")) return;
        try {
            await deleteEmployee(id);
            onDelete();
        } catch (err) {
            alert("Failed to delete employee: " + err);
        }
    };

    const handleEdit = async (employee: Employee) => {
        setSelectedEmployee(employee);
        setShowForm(2);
    };

    return (
        <div className="employee-table-container">
            <table className="employee-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Position</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.position}</td>
                            <td>${emp.salary}</td>
                            <td className="action-buttons">
                                <button
                                    className="edit-button"
                                    onClick={() => handleEdit(emp)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="delete-button"
                                    onClick={() => handleDelete(emp.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}