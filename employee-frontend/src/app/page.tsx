'use client';

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import Pagination from "../components/Pagination";
import FormContainer from "../components/FormContainer";
import { fetchEmployees } from "../api/employee";
import { Employee } from "../types/employee";
import '../styles/Page.css';
import { AxiosError } from "axios";

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [totalNumber, setTotalNumber] = useState(0);
  const [showForm, setShowForm] = useState<0 | 1 | 2>(0); // 0=list, 1=add, 2=edit
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  const loadEmployees = useCallback(async () => {
    try {
      const res = await fetchEmployees(debouncedSearch, page, limit);
      setEmployees(res.data);
      setTotalPages(res.paginationResponseDto?.totalPages ?? 1);
      setTotalNumber(res.paginationResponseDto?.total ?? 0)
      if (page > (res.paginationResponseDto?.totalPages ?? 1)) setPage(1);
    } catch (err) {
      const axiosError = err as AxiosError<{ message: string }>;
      if (axiosError.response?.data?.message) {
        alert(`Error: ${axiosError.response.data.message}`);
      } else {
        alert("Failed to load employees. Please try again.");
      }
    }
  }, [debouncedSearch, page, limit]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  return (
    <div className="home-container">
      <h1 className="home-title">Employees</h1>

      <AnimatePresence mode="wait">
        {showForm === 0 ? (
          <FormContainer keyProp="list">
            <div className="home-header">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              <button
                className="primary-btn"
                onClick={() => {
                  setSelectedEmployee(null);
                  setShowForm(1);
                }}
              >
                Add New Employee
              </button>
            </div>

            <EmployeeList
              employees={employees}
              onDelete={loadEmployees}
              setShowForm={setShowForm}
              setSelectedEmployee={setSelectedEmployee}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              totalNumber={totalNumber}
              limit={limit}
              onPageChange={setPage}
              onLimitChange={setLimit}
              limitOptions={[5, 10, 20]}
            />
          </FormContainer>
        ) : showForm === 1 ? (
          <FormContainer keyProp="add">
            <button
              className="secondary-btn"
              onClick={() => {
                setSelectedEmployee(null);
                setShowForm(0);
              }}
            >
              ← Back to List
            </button>
            <h2 className="home-subtitle">Add New Employee</h2>
            <EmployeeForm
              onSuccess={() => {
                setSelectedEmployee(null);
                setShowForm(0);
                loadEmployees();
              }}
            />
          </FormContainer>
        ) : showForm === 2 && selectedEmployee ? (
          <FormContainer keyProp={`edit-${selectedEmployee.id}`}>
            <button
              className="secondary-btn"
              onClick={() => {
                setSelectedEmployee(null);
                setShowForm(0);
              }}
            >
              ← Back to List
            </button>
            <h2 className="home-subtitle">Edit Employee</h2>
            <EmployeeForm
              selectedEmployee={selectedEmployee}
              editMode={true}
              onSuccess={() => {
                setSelectedEmployee(null);
                setShowForm(0);
                loadEmployees();
              }}
            />
          </FormContainer>
        ) : null}
      </AnimatePresence>
    </div>
  );
}