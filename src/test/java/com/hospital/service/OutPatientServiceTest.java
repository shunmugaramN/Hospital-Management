package com.hospital.service;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.OutPatientMapper;
import com.hospital.model.dto.OutPatientRequest;
import com.hospital.model.dto.OutPatientResponse;
import com.hospital.model.entity.OutPatient;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.Gender;
import com.hospital.model.enums.PatientStatus;
import com.hospital.repository.OutPatientRepository;
import com.hospital.service.impl.OutPatientServiceImpl;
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
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("OutPatient Service Tests")
class OutPatientServiceTest {

    @Mock
    private OutPatientRepository outPatientRepository;

    @Mock
    private OutPatientMapper outPatientMapper;

    @InjectMocks
    private OutPatientServiceImpl outPatientService;

    private OutPatientRequest request;
    private OutPatient outPatient;
    private OutPatientResponse response;

    @BeforeEach
    void setUp() {
        request = new OutPatientRequest();
        request.setFirstName("Bob");
        request.setLastName("Johnson");
        request.setEmail("bob.johnson@email.com");
        request.setPhone("+918888777766");
        request.setGender(Gender.MALE);
        request.setAppointmentDate(LocalDateTime.now().plusDays(1));
        request.setDepartment(Department.GENERAL_SURGERY);
        request.setStatus(PatientStatus.SCHEDULED);

        outPatient = new OutPatient();
        outPatient.setId(1L);
        outPatient.setPatientId("OP-250223-6000");
        outPatient.setFirstName("Bob");
        outPatient.setLastName("Johnson");
        outPatient.setEmail("bob.johnson@email.com");
        outPatient.setDepartment(Department.GENERAL_SURGERY);
        outPatient.setStatus(PatientStatus.SCHEDULED);
        outPatient.setActive(true);

        response = new OutPatientResponse();
        response.setId(1L);
        response.setPatientId("OP-250223-6000");
        response.setFirstName("Bob");
        response.setStatus(PatientStatus.SCHEDULED);
    }

    @Test
    @DisplayName("Should register outpatient successfully")
    void registerOutPatient_Success() {
        when(outPatientRepository.existsByEmail(anyString())).thenReturn(false);
        when(outPatientMapper.toEntity(any())).thenReturn(outPatient);
        when(outPatientRepository.save(any())).thenReturn(outPatient);
        when(outPatientMapper.toResponse(any())).thenReturn(response);

        OutPatientResponse result = outPatientService.registerOutPatient(request);

        assertThat(result).isNotNull();
        assertThat(result.getPatientId()).isEqualTo("OP-250223-6000");
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException for duplicate email")
    void registerOutPatient_DuplicateEmail_ThrowsException() {
        when(outPatientRepository.existsByEmail(anyString())).thenReturn(true);

        assertThatThrownBy(() -> outPatientService.registerOutPatient(request))
                .isInstanceOf(DuplicateResourceException.class);
    }

    @Test
    @DisplayName("Should get outpatient by ID")
    void getOutPatientById_Success() {
        when(outPatientRepository.findById(1L)).thenReturn(Optional.of(outPatient));
        when(outPatientMapper.toResponse(outPatient)).thenReturn(response);

        OutPatientResponse result = outPatientService.getOutPatientById(1L);

        assertThat(result.getPatientId()).isEqualTo("OP-250223-6000");
    }

    @Test
    @DisplayName("Should throw exception for unknown outpatient ID")
    void getOutPatientById_NotFound_ThrowsException() {
        when(outPatientRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> outPatientService.getOutPatientById(999L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    @DisplayName("Should soft delete outpatient")
    void deleteOutPatient_Success() {
        when(outPatientRepository.findById(1L)).thenReturn(Optional.of(outPatient));

        outPatientService.deleteOutPatient(1L);

        assertThat(outPatient.isActive()).isFalse();
        verify(outPatientRepository).save(outPatient);
    }
}
