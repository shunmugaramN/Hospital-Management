package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO for Doctor data.
 */
@Data
@Schema(description = "Doctor response payload")
public class DoctorResponse {

    private Long id;
    private String doctorId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private Gender gender;
    private LocalDate dateOfBirth;
    private Department department;
    private String specialization;
    private String licenseNumber;
    private Integer yearsOfExperience;
    private String qualification;
    private EmployeeType employeeType;
    private BloodGroup bloodGroup;
    private LocalDate joiningDate;
    private String address;
    private Double consultationFee;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
