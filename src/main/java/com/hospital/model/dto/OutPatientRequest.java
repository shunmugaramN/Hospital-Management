package com.hospital.model.dto;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.PatientStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Request DTO for creating / updating an OutPatient.
 */
@Data
@Schema(description = "Request payload for OutPatient operations")
public class OutPatientRequest {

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

    private BloodGroup bloodGroup;

    @Size(max = 500)
    private String address;

    @Size(max = 100)
    private String emergencyContactName;

    @Pattern(regexp = "^[+]?[0-9]{10,15}$", message = "Invalid emergency contact")
    private String emergencyContactPhone;

    @NotNull(message = "Appointment date is required")
    private LocalDateTime appointmentDate;

    @NotNull(message = "Department is required")
    private Department department;

    private Long doctorId;

    @Size(max = 500)
    private String reasonForVisit;

    @Size(max = 500)
    private String diagnosis;

    @NotNull(message = "Status is required")
    private PatientStatus status;

    private LocalDateTime followUpDate;

    @Size(max = 100)
    private String insuranceProvider;

    @Size(max = 50)
    private String insuranceNumber;

    private String notes;
}
