package com.hospital.service.impl;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.OutPatientMapper;
import com.hospital.model.dto.OutPatientRequest;
import com.hospital.model.dto.OutPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.OutPatient;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import com.hospital.repository.OutPatientRepository;
import com.hospital.service.OutPatientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.atomic.AtomicLong;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class OutPatientServiceImpl implements OutPatientService {

    private static final String OUT_PATIENT_NOT_FOUND = "OutPatient";
    private static final String ID_FIELD = "id";

    private final OutPatientRepository outPatientRepository;
    private final OutPatientMapper outPatientMapper;

    private static final AtomicLong OP_COUNTER = new AtomicLong(6000);

    @Override
    @Transactional
    public OutPatientResponse registerOutPatient(OutPatientRequest request) {
        log.info("Registering outpatient with email: {}", request.getEmail());
        if (outPatientRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Patient already registered with email: " + request.getEmail());
        }
        OutPatient patient = outPatientMapper.toEntity(request);
        patient.setPatientId(generatePatientId());
        return outPatientMapper.toResponse(outPatientRepository.save(patient));
    }

    @Override
    public OutPatientResponse getOutPatientById(Long id) {
        return outPatientMapper.toResponse(findActiveOutPatientById(id));
    }

    @Override
    public OutPatientResponse getOutPatientByPatientId(String patientId) {
        OutPatient patient = outPatientRepository.findByPatientIdAndActiveTrue(patientId)
                .orElseThrow(() -> new ResourceNotFoundException(OUT_PATIENT_NOT_FOUND, "patientId", patientId));
        return outPatientMapper.toResponse(patient);
    }

    @Override
    @Transactional
    public OutPatientResponse updateOutPatient(Long id, OutPatientRequest request) {
        OutPatient patient = findActiveOutPatientById(id);
        outPatientMapper.updateEntity(request, patient);
        return outPatientMapper.toResponse(outPatientRepository.save(patient));
    }

    @Override
    @Transactional
    public void deleteOutPatient(Long id) {
        OutPatient patient = findActiveOutPatientById(id);
        patient.setActive(false);
        outPatientRepository.save(patient);
    }

    @Override
    public PagedResponse<OutPatientResponse> getAllOutPatients(Pageable pageable) {
        return PagedResponse.from(outPatientRepository.findByActiveTrue(pageable).map(outPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<OutPatientResponse> getOutPatientsByStatus(PatientStatus status, Pageable pageable) {
        return PagedResponse.from(outPatientRepository.findByStatusAndActiveTrue(status, pageable)
                .map(outPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<OutPatientResponse> getOutPatientsByDepartment(Department department, Pageable pageable) {
        return PagedResponse.from(outPatientRepository.findByDepartmentAndActiveTrue(department, pageable)
                .map(outPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<OutPatientResponse> getOutPatientsByDoctor(Long doctorId, Pageable pageable) {
        return PagedResponse.from(outPatientRepository.findByDoctorIdAndActiveTrue(doctorId, pageable)
                .map(outPatientMapper::toResponse));
    }

    @Override
    public PagedResponse<OutPatientResponse> searchOutPatients(String search, Pageable pageable) {
        return PagedResponse.from(outPatientRepository.searchOutPatients(search, pageable).map(outPatientMapper::toResponse));
    }

    private OutPatient findActiveOutPatientById(Long id) {
        return outPatientRepository.findById(id)
                .filter(OutPatient::isActive)
                .orElseThrow(() -> new ResourceNotFoundException(OUT_PATIENT_NOT_FOUND, ID_FIELD, id));
    }

    private String generatePatientId() {
        String date = LocalDate.now().format(DateTimeFormatter.ofPattern("yyMMdd"));
        return "OP-" + date + "-" + OP_COUNTER.getAndIncrement();
    }
}
