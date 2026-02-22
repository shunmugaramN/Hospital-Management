package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.NurseSpecialization;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO for Nurse data.
 */
@Data
public class NurseResponse {
    private Long id;
    private String nurseId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private Gender gender;
    private LocalDate dateOfBirth;
    private Department department;
    private NurseSpecialization specialization;
    private String licenseNumber;
    private Integer yearsOfExperience;
    private String qualification;
    private EmployeeType employeeType;
    private BloodGroup bloodGroup;
    private LocalDate joiningDate;
    private String address;
    private String shiftTiming;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
