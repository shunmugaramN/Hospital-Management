package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.PatientStatus;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Response DTO for InPatient data.
 */
@Data
public class InPatientResponse {
    private Long id;
    private String patientId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private Gender gender;
    private LocalDate dateOfBirth;
    private BloodGroup bloodGroup;
    private String address;
    private String emergencyContactName;
    private String emergencyContactPhone;
    private LocalDateTime admissionDate;
    private LocalDateTime dischargeDate;
    private String roomNumber;
    private String wardNumber;
    private String bedNumber;
    private Department department;
    private Long attendingDoctorId;
    private String primaryDiagnosis;
    private String secondaryDiagnosis;
    private PatientStatus status;
    private String insuranceProvider;
    private String insuranceNumber;
    private String notes;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
