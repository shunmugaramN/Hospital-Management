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
 * Request DTO for creating / updating a Doctor.
 */
@Data
@Schema(description = "Request payload for Doctor operations")
public class DoctorRequest {

    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
    @Schema(description = "Doctor's first name", example = "John")
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
    @Schema(description = "Doctor's last name", example = "Smith")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Schema(description = "Doctor's email address", example = "john.smith@hospital.com")
    private String email;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+]?[0-9]{10,15}$", message = "Invalid phone number")
    @Schema(description = "Doctor's phone number", example = "+919876543210")
    private String phone;

    @NotNull(message = "Gender is required")
    @Schema(description = "Doctor's gender")
    private Gender gender;

    @Past(message = "Date of birth must be in the past")
    @Schema(description = "Date of birth", example = "1980-05-15")
    private LocalDate dateOfBirth;

    @NotNull(message = "Department is required")
    @Schema(description = "Hospital department")
    private Department department;

    @NotBlank(message = "Specialization is required")
    @Size(max = 100)
    @Schema(description = "Medical specialization", example = "Interventional Cardiology")
    private String specialization;

    @NotBlank(message = "License number is required")
    @Schema(description = "Medical license number", example = "MCI-2024-12345")
    private String licenseNumber;

    @Min(value = 0, message = "Years of experience cannot be negative")
    @Max(value = 60, message = "Years of experience cannot exceed 60")
    @Schema(description = "Years of medical experience", example = "10")
    private Integer yearsOfExperience;

    @Size(max = 200)
    @Schema(description = "Qualification details", example = "MBBS, MD Cardiology")
    private String qualification;

    @NotNull(message = "Employee type is required")
    @Schema(description = "Employment type")
    private EmployeeType employeeType;

    @Schema(description = "Blood group")
    private BloodGroup bloodGroup;

    @Schema(description = "Joining date", example = "2020-01-15")
    private LocalDate joiningDate;

    @Size(max = 500)
    @Schema(description = "Residential address")
    private String address;

    @DecimalMin(value = "0.0", message = "Consultation fee cannot be negative")
    @Schema(description = "Consultation fee in INR", example = "500.00")
    private Double consultationFee;
}
