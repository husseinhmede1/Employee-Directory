'use client';

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Messages } from "@/constants/messages";
import { createEmployee, updateEmployee } from "../api/employee";
import { Employee } from "@/types/employee";
import '../styles/EmployeeForm.css';

export const employeeSchema = z.object({
    name: z.string().min(1, { message: Messages.NAME_VALID }),
    email: z.string().email({ message: Messages.EMAIL_VALID }),
    position: z.string().min(1, { message: Messages.POSITION_VALID }),
    salary: z.number().min(0, { message: Messages.SALARY_VALID }),
});
type EmployeeFormData = z.infer<typeof employeeSchema>;

type EmployeeFormProps = {
    editMode?: boolean;
    selectedEmployee?: Employee | null;
    onSuccess: () => void;
};

export default function EmployeeForm({
    editMode = false,
    selectedEmployee = null,
    onSuccess,
}: EmployeeFormProps) {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<EmployeeFormData>({
        resolver: zodResolver(employeeSchema),
    });

    // Prefill form when editing
    useEffect(() => {
        if (editMode && selectedEmployee) {
            reset({
                name: selectedEmployee.name,
                email: selectedEmployee.email,
                position: selectedEmployee.position,
                salary: selectedEmployee.salary,
            });
        } else {
            reset();
        }
    }, [editMode, selectedEmployee, reset]);

    const onSubmit = async (data: EmployeeFormData) => {
        try {
            if (editMode && selectedEmployee?.id) {
                await updateEmployee(selectedEmployee.id, data);
                alert("Employee updated successfully!");
            } else if (!selectedEmployee) {
                await createEmployee(data);
                alert("Employee created successfully!");
            } else {
                alert("Error: Cannot edit without an employee ID");
            }
            onSuccess();
        } catch (error: any) {
            if (error.response?.data?.message) {
                alert("Error: " + error.response.data.message);
            } else {
                alert("Something went wrong");
            }
        } finally {
            reset();
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="employee-form">
            <input
                type="text"
                placeholder="Name"
                {...register("name")}
                className={errors.name ? "employee-input employee-input-error" : "employee-input"}
            />
            {errors.name && <p className="error-message">{errors.name.message}</p>}

            <input
                type="email"
                placeholder="Email"
                {...register("email")}
                className={errors.name ? "employee-input employee-input-error" : "employee-input"} />
            {errors.email && <p className="error-message">{errors.email.message}</p>}

            <input type="text"
                placeholder="Position"
                {...register("position")}
                className={errors.name ? "employee-input employee-input-error" : "employee-input"} />
            {errors.position && <p className="error-message">{errors.position.message}</p>}

            <input
                type="number"
                placeholder="Salary"
                {...register("salary", { valueAsNumber: true })}
                className={errors.name ? "employee-input employee-input-error" : "employee-input"} />
            {errors.salary && <p className="error-message">{errors.salary.message}</p>}

            <button type="submit" className="employee-button">
                Add
            </button>
        </form>
    );
}