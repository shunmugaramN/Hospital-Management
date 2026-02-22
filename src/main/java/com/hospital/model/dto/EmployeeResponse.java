package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO for Employee data.
 */
@Data
public class EmployeeResponse {
    private Long id;
    private String employeeId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private Gender gender;
    private LocalDate dateOfBirth;
    private Department department;
    private String designation;
    private EmployeeType employeeType;
    private BloodGroup bloodGroup;
    private LocalDate joiningDate;
    private String address;
    private Double salary;
    private String emergencyContact;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
