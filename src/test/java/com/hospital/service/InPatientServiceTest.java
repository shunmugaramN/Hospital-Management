package com.hospital.service;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.InPatientMapper;
import com.hospital.model.dto.InPatientRequest;
import com.hospital.model.dto.InPatientResponse;
import com.hospital.model.entity.InPatient;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.PatientStatus;
import com.hospital.repository.InPatientRepository;
import com.hospital.service.impl.InPatientServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("InPatient Service Tests")
class InPatientServiceTest {

    @Mock
    private InPatientRepository inPatientRepository;

    @Mock
    private InPatientMapper inPatientMapper;

    @InjectMocks
    private InPatientServiceImpl inPatientService;

    private InPatientRequest request;
    private InPatient inPatient;
    private InPatientResponse response;

    @BeforeEach
    void setUp() {
        request = new InPatientRequest();
        request.setFirstName("Alice");
        request.setLastName("Brown");
        request.setEmail("alice.brown@email.com");
        request.setPhone("+919999888877");
        request.setGender(Gender.FEMALE);
        request.setAdmissionDate(LocalDateTime.now());
        request.setDepartment(Department.CARDIOLOGY);
        request.setStatus(PatientStatus.ACTIVE);

        inPatient = new InPatient();
        inPatient.setId(1L);
        inPatient.setPatientId("IP-250223-5000");
        inPatient.setFirstName("Alice");
        inPatient.setLastName("Brown");
        inPatient.setEmail("alice.brown@email.com");
        inPatient.setDepartment(Department.CARDIOLOGY);
        inPatient.setStatus(PatientStatus.ACTIVE);
        inPatient.setActive(true);

        response = new InPatientResponse();
        response.setId(1L);
        response.setPatientId("IP-250223-5000");
        response.setFirstName("Alice");
        response.setStatus(PatientStatus.ACTIVE);
    }

    @Test
    @DisplayName("Should admit patient successfully")
    void admitPatient_Success() {
        when(inPatientRepository.existsByEmail(anyString())).thenReturn(false);
        when(inPatientMapper.toEntity(any())).thenReturn(inPatient);
        when(inPatientRepository.save(any())).thenReturn(inPatient);
        when(inPatientMapper.toResponse(any())).thenReturn(response);

        InPatientResponse result = inPatientService.admitPatient(request);

        assertThat(result).isNotNull();
        assertThat(result.getStatus()).isEqualTo(PatientStatus.ACTIVE);
    }

    @Test
    @DisplayName("Should throw exception for duplicate email")
    void admitPatient_DuplicateEmail_ThrowsException() {
        when(inPatientRepository.existsByEmail(anyString())).thenReturn(true);

        assertThatThrownBy(() -> inPatientService.admitPatient(request))
                .isInstanceOf(DuplicateResourceException.class);
        verify(inPatientRepository, never()).save(any());
    }

    @Test
    @DisplayName("Should discharge patient and set discharge date")
    void dischargePatient_Success() {
        when(inPatientRepository.findById(1L)).thenReturn(Optional.of(inPatient));
        when(inPatientRepository.save(any())).thenReturn(inPatient);
        when(inPatientMapper.toResponse(any())).thenReturn(response);

        inPatientService.dischargePatient(1L);

        assertThat(inPatient.getStatus()).isEqualTo(PatientStatus.DISCHARGED);
        assertThat(inPatient.getDischargeDate()).isNotNull();
        verify(inPatientRepository).save(inPatient);
    }

    @Test
    @DisplayName("Should throw exception when discharging non-existent patient")
    void dischargePatient_NotFound_ThrowsException() {
        when(inPatientRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> inPatientService.dischargePatient(999L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    @DisplayName("Should soft delete in-patient")
    void deleteInPatient_Success() {
        when(inPatientRepository.findById(1L)).thenReturn(Optional.of(inPatient));

        inPatientService.deleteInPatient(1L);

        assertThat(inPatient.isActive()).isFalse();
        verify(inPatientRepository).save(inPatient);
    }

    @Test
    @DisplayName("Should get in-patient by ID")
    void getInPatientById_Success() {
        when(inPatientRepository.findById(1L)).thenReturn(Optional.of(inPatient));
        when(inPatientMapper.toResponse(inPatient)).thenReturn(response);

        InPatientResponse result = inPatientService.getInPatientById(1L);

        assertThat(result).isNotNull();
        assertThat(result.getPatientId()).isEqualTo("IP-250223-5000");
    }

    @Test
    @DisplayName("Should throw exception for inactive in-patient")
    void getInPatientById_InactivePatient_ThrowsException() {
        inPatient.setActive(false);
        when(inPatientRepository.findById(1L)).thenReturn(Optional.of(inPatient));

        assertThatThrownBy(() -> inPatientService.getInPatientById(1L))
                .isInstanceOf(ResourceNotFoundException.class);
    }
}
