package com.hospital.service;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.DoctorMapper;
import com.hospital.model.dto.DoctorRequest;
import com.hospital.model.dto.DoctorResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.Doctor;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import com.hospital.repository.DoctorRepository;
import com.hospital.service.impl.DoctorServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for DoctorServiceImpl.
 * Covers all CRUD operations and edge cases.
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("Doctor Service Tests")
class DoctorServiceTest {

    @Mock
    private DoctorRepository doctorRepository;

    @Mock
    private DoctorMapper doctorMapper;

    @InjectMocks
    private DoctorServiceImpl doctorService;

    private DoctorRequest doctorRequest;
    private Doctor doctor;
    private DoctorResponse doctorResponse;

    @BeforeEach
    void setUp() {
        doctorRequest = new DoctorRequest();
        doctorRequest.setFirstName("John");
        doctorRequest.setLastName("Smith");
        doctorRequest.setEmail("john.smith@hospital.com");
        doctorRequest.setPhone("+919876543210");
        doctorRequest.setGender(Gender.MALE);
        doctorRequest.setDateOfBirth(LocalDate.of(1980, 5, 15));
        doctorRequest.setDepartment(Department.CARDIOLOGY);
        doctorRequest.setSpecialization("Interventional Cardiology");
        doctorRequest.setLicenseNumber("MCI-2024-12345");
        doctorRequest.setYearsOfExperience(10);
        doctorRequest.setEmployeeType(EmployeeType.FULL_TIME);
        doctorRequest.setConsultationFee(500.0);

        doctor = new Doctor();
        doctor.setId(1L);
        doctor.setDoctorId("DOC-24-1000");
        doctor.setFirstName("John");
        doctor.setLastName("Smith");
        doctor.setEmail("john.smith@hospital.com");
        doctor.setDepartment(Department.CARDIOLOGY);
        doctor.setActive(true);

        doctorResponse = new DoctorResponse();
        doctorResponse.setId(1L);
        doctorResponse.setDoctorId("DOC-24-1000");
        doctorResponse.setFirstName("John");
        doctorResponse.setLastName("Smith");
        doctorResponse.setEmail("john.smith@hospital.com");
        doctorResponse.setDepartment(Department.CARDIOLOGY);
    }

    // ─── CREATE ───────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Should create doctor successfully")
    void createDoctor_Success() {
        when(doctorRepository.existsByEmail(anyString())).thenReturn(false);
        when(doctorRepository.existsByLicenseNumber(anyString())).thenReturn(false);
        when(doctorMapper.toEntity(any(DoctorRequest.class))).thenReturn(doctor);
        when(doctorRepository.save(any(Doctor.class))).thenReturn(doctor);
        when(doctorMapper.toResponse(any(Doctor.class))).thenReturn(doctorResponse);

        DoctorResponse result = doctorService.createDoctor(doctorRequest);

        assertThat(result).isNotNull();
        assertThat(result.getEmail()).isEqualTo("john.smith@hospital.com");
        assertThat(result.getDepartment()).isEqualTo(Department.CARDIOLOGY);
        verify(doctorRepository).save(any(Doctor.class));
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException when email already exists")
    void createDoctor_DuplicateEmail_ThrowsException() {
        when(doctorRepository.existsByEmail(anyString())).thenReturn(true);

        assertThatThrownBy(() -> doctorService.createDoctor(doctorRequest))
                .isInstanceOf(DuplicateResourceException.class)
                .hasMessageContaining("john.smith@hospital.com");

        verify(doctorRepository, never()).save(any());
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException when license already exists")
    void createDoctor_DuplicateLicense_ThrowsException() {
        when(doctorRepository.existsByEmail(anyString())).thenReturn(false);
        when(doctorRepository.existsByLicenseNumber(anyString())).thenReturn(true);

        assertThatThrownBy(() -> doctorService.createDoctor(doctorRequest))
                .isInstanceOf(DuplicateResourceException.class)
                .hasMessageContaining("MCI-2024-12345");
    }

    // ─── READ ─────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Should get doctor by ID successfully")
    void getDoctorById_Success() {
        when(doctorRepository.findById(1L)).thenReturn(Optional.of(doctor));
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        DoctorResponse result = doctorService.getDoctorById(1L);

        assertThat(result).isNotNull();
        assertThat(result.getId()).isEqualTo(1L);
    }

    @Test
    @DisplayName("Should throw ResourceNotFoundException when doctor not found by ID")
    void getDoctorById_NotFound_ThrowsException() {
        when(doctorRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> doctorService.getDoctorById(999L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("999");
    }

    @Test
    @DisplayName("Should throw ResourceNotFoundException for inactive doctor")
    void getDoctorById_InactiveDoctor_ThrowsException() {
        doctor.setActive(false);
        when(doctorRepository.findById(1L)).thenReturn(Optional.of(doctor));

        assertThatThrownBy(() -> doctorService.getDoctorById(1L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    @DisplayName("Should get doctor by doctor ID code")
    void getDoctorByDoctorId_Success() {
        when(doctorRepository.findByDoctorIdAndActiveTrue("DOC-24-1000")).thenReturn(Optional.of(doctor));
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        DoctorResponse result = doctorService.getDoctorByDoctorId("DOC-24-1000");

        assertThat(result).isNotNull();
        assertThat(result.getDoctorId()).isEqualTo("DOC-24-1000");
    }

    @Test
    @DisplayName("Should get all active doctors paginated")
    void getAllDoctors_Success() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<Doctor> page = new PageImpl<>(List.of(doctor));
        when(doctorRepository.findByActiveTrue(pageable)).thenReturn(page);
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        PagedResponse<DoctorResponse> result = doctorService.getAllDoctors(pageable);

        assertThat(result).isNotNull();
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getTotalElements()).isEqualTo(1);
    }

    @Test
    @DisplayName("Should get doctors by department")
    void getDoctorsByDepartment_Success() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<Doctor> page = new PageImpl<>(List.of(doctor));
        when(doctorRepository.findByDepartmentAndActiveTrue(Department.CARDIOLOGY, pageable)).thenReturn(page);
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        PagedResponse<DoctorResponse> result = doctorService.getDoctorsByDepartment(Department.CARDIOLOGY, pageable);

        assertThat(result.getContent()).hasSize(1);
    }

    @Test
    @DisplayName("Should search doctors by name")
    void searchDoctors_Success() {
        Pageable pageable = PageRequest.of(0, 10);
        Page<Doctor> page = new PageImpl<>(List.of(doctor));
        when(doctorRepository.searchDoctors("John", pageable)).thenReturn(page);
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        PagedResponse<DoctorResponse> result = doctorService.searchDoctors("John", pageable);

        assertThat(result.getContent()).isNotEmpty();
    }

    // ─── UPDATE ───────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Should update doctor successfully")
    void updateDoctor_Success() {
        when(doctorRepository.findById(1L)).thenReturn(Optional.of(doctor));
        when(doctorRepository.existsByEmail(anyString())).thenReturn(false);
        when(doctorRepository.save(any(Doctor.class))).thenReturn(doctor);
        when(doctorMapper.toResponse(doctor)).thenReturn(doctorResponse);

        DoctorResponse result = doctorService.updateDoctor(1L, doctorRequest);

        assertThat(result).isNotNull();
        verify(doctorMapper).updateEntity(eq(doctorRequest), eq(doctor));
        verify(doctorRepository).save(doctor);
    }

    @Test
    @DisplayName("Should throw exception when updating non-existent doctor")
    void updateDoctor_NotFound_ThrowsException() {
        when(doctorRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> doctorService.updateDoctor(999L, doctorRequest))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    // ─── DELETE ───────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Should soft delete doctor successfully")
    void deleteDoctor_Success() {
        when(doctorRepository.findById(1L)).thenReturn(Optional.of(doctor));
        when(doctorRepository.save(any(Doctor.class))).thenReturn(doctor);

        doctorService.deleteDoctor(1L);

        assertThat(doctor.isActive()).isFalse();
        verify(doctorRepository).save(doctor);
    }

    @Test
    @DisplayName("Should throw exception when deleting non-existent doctor")
    void deleteDoctor_NotFound_ThrowsException() {
        when(doctorRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> doctorService.deleteDoctor(999L))
                .isInstanceOf(ResourceNotFoundException.class);
    }
}
