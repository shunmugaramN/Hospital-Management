package com.hospital.model.entity;

import com.hospital.model.enums.BloodGroup;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.PatientStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * InPatient entity – patients admitted to the hospital.
 */
@Entity
@Table(name = "in_patients")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InPatient extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "patient_id", unique = true, nullable = false, length = 20)
    private String patientId;

    @Column(name = "first_name", nullable = false, length = 50)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false, length = 15)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    @Column(name = "blood_group")
    private BloodGroup bloodGroup;

    @Column(length = 500)
    private String address;

    @Column(name = "emergency_contact_name", length = 100)
    private String emergencyContactName;

    @Column(name = "emergency_contact_phone", length = 15)
    private String emergencyContactPhone;

    // Admission details
    @Column(name = "admission_date", nullable = false)
    private LocalDateTime admissionDate;

    @Column(name = "discharge_date")
    private LocalDateTime dischargeDate;

    @Column(name = "room_number", length = 20)
    private String roomNumber;

    @Column(name = "ward_number", length = 20)
    private String wardNumber;

    @Column(name = "bed_number", length = 20)
    private String bedNumber;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Department department;

    @Column(name = "attending_doctor_id")
    private Long attendingDoctorId;

    @Column(name = "primary_diagnosis", length = 500)
    private String primaryDiagnosis;

    @Column(name = "secondary_diagnosis", length = 500)
    private String secondaryDiagnosis;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PatientStatus status;

    @Column(name = "insurance_provider", length = 100)
    private String insuranceProvider;

    @Column(name = "insurance_number", length = 50)
    private String insuranceNumber;

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;
}
