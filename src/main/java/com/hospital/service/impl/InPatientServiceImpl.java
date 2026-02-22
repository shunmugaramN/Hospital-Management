package com.hospital.service.impl;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.InPatientMapper;
import com.hospital.model.dto.InPatientRequest;
import com.hospital.model.dto.InPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.InPatient;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import com.hospital.repository.InPatientRepository;
import com.hospital.service.InPatientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.atomic.AtomicLong;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class InPatientServiceImpl implements InPatientService {

    private static final String IN_PATIENT_NOT_FOUND = "InPatient";
    private static final String ID_FIELD = "id";

    private final InPatientRepository inPatientRepository;
    private final InPatientMapper inPatientMapper;

    private static final AtomicLong IP_COUNTER = new AtomicLong(5000);

    @Override
    @Transactional
    public InPatientResponse admitPatient(InPatientRequest request) {
        log.info("Admitting patient with email: {}", request.getEmail());
        if (inPatientRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Patient already registered with email: " + request.getEmail());
        }
        InPatient patient = inPatientMapper.toEntity(request);
        patient.setPatientId(generatePatientId("IP"));
        return inPatientMapper.toResponse(inPatientRepository.save(patient));
    }

    @Override
    public InPatientResponse getInPatientById(Long id) {
        return inPatientMapper.toResponse(findActiveInPatientById(id));
    }

    @Override
    public InPatientResponse getInPatientByPatientId(String patientId) {
        InPatient patient = inPatientRepository.findByPatientIdAndActiveTrue(patientId)
                .orElseThrow(() -> new ResourceNotFoundException(IN_PATIENT_NOT_FOUND, "patientId", patientId));
        return inPatientMapper.toResponse(patient);
    }

    @Override
    @Transactional
    public InPatientResponse updateInPatient(Long id, InPatientRequest request) {
        InPatient patient = findActiveInPatientById(id);
        inPatientMapper.updateEntity(request, patient);
        return inPatientMapper.toResponse(inPatientRepository.save(patient));
    }

    @Override
    @Transactional
    public InPatientResponse dischargePatient(Long id) {
        log.info("Discharging patient with id: {}", id);
        InPatient patient = findActiveInPatientById(id);
        patient.setStatus(PatientStatus.DISCHARGED);
        patient.setDischargeDate(LocalDateTime.now());
        return inPatientMapper.toResponse(inPatientRepository.save(patient));
    }

    @Override
    @Transactional
    public void deleteInPatient(Long id) {
        InPatient patient = findActiveInPatientById(id);
        patient.setActive(false);
        inPatientRepository.save(patient);
    }

    @Override
    public PagedResponse<InPatientResponse> getAllInPatients(Pageable pageable) {
        return PagedResponse.from(inPatientRepository.findByActiveTrue(pageable).map(inPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<InPatientResponse> getInPatientsByStatus(PatientStatus status, Pageable pageable) {
        return PagedResponse.from(inPatientRepository.findByStatusAndActiveTrue(status, pageable)
                .map(inPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<InPatientResponse> getInPatientsByDepartment(Department department, Pageable pageable) {
        return PagedResponse.from(inPatientRepository.findByDepartmentAndActiveTrue(department, pageable)
                .map(inPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<InPatientResponse> getInPatientsByDoctor(Long doctorId, Pageable pageable) {
        return PagedResponse.from(inPatientRepository.findByAttendingDoctorIdAndActiveTrue(doctorId, pageable)
                .map(inPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<InPatientResponse> searchInPatients(String search, Pageable pageable) {
        return PagedResponse.from(inPatientRepository.searchInPatients(search, pageable).map(inPatientMapper::toResponse));
    }

    private InPatient findActiveInPatientById(Long id) {
        return inPatientRepository.findById(id)
                .filter(InPatient::isActive)
                .orElseThrow(() -> new ResourceNotFoundException(IN_PATIENT_NOT_FOUND, ID_FIELD, id));
    }

    private String generatePatientId(String prefix) {
        String date = LocalDate.now().format(DateTimeFormatter.ofPattern("yyMMdd"));
        return prefix + "-" + date + "-" + IP_COUNTER.getAndIncrement();
    }
}
