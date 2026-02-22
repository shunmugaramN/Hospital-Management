package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

/**
 * Request DTO for creating / updating an Employee.
 */
@Data
@Schema(description = "Request payload for Employee operations")
public class EmployeeRequest {

    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50)
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9]{10,15}$", message = "Invalid phone number")
    private String phone;

    @NotNull(message = "Gender is required")
    private Gender gender;

    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotNull(message = "Department is required")
    private Department department;

    @NotBlank(message = "Designation is required")
    @Size(max = 100)
    private String designation;

    @NotNull(message = "Employee type is required")
    private EmployeeType employeeType;

    private BloodGroup bloodGroup;

    private LocalDate joiningDate;

    @Size(max = 500)
    private String address;

    @DecimalMin(value = "0.0", message = "Salary cannot be negative")
    private Double salary;

    @Pattern(regexp = "^[+]?[0-9]{10,15}$", message = "Invalid emergency contact number")
    private String emergencyContact;
}
