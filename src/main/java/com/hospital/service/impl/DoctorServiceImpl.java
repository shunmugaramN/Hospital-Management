package com.hospital.service.impl;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.DoctorMapper;
import com.hospital.model.dto.DoctorRequest;
import com.hospital.model.dto.DoctorResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.Doctor;
import com.hospital.model.enums.Department;
import com.hospital.repository.DoctorRepository;
import com.hospital.service.DoctorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Service implementation for Doctor CRUD operations.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class DoctorServiceImpl implements DoctorService {

    private static final String DOCTOR_NOT_FOUND = "Doctor";
    private static final String ID_FIELD = "id";

    private final DoctorRepository doctorRepository;
    private final DoctorMapper doctorMapper;

    // Simple sequential ID generator (use DB sequence in production)
    private static final AtomicLong DOCTOR_COUNTER = new AtomicLong(1000);

    @Override
    @Transactional
    public DoctorResponse createDoctor(DoctorRequest request) {
        log.info("Creating doctor with email: {}", request.getEmail());

        if (doctorRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Doctor already exists with email: " + request.getEmail());
        }
        if (doctorRepository.existsByLicenseNumber(request.getLicenseNumber())) {
            throw new DuplicateResourceException("Doctor already registered with license: " + request.getLicenseNumber());
        }

        Doctor doctor = doctorMapper.toEntity(request);
        doctor.setDoctorId(generateDoctorId());
        Doctor saved = doctorRepository.save(doctor);
        log.info("Doctor created with ID: {}", saved.getDoctorId());
        return doctorMapper.toResponse(saved);
    }

    @Override
    public DoctorResponse getDoctorById(Long id) {
        return doctorMapper.toResponse(findActiveDoctorById(id));
    }

    @Override
    public DoctorResponse getDoctorByDoctorId(String doctorId) {
        Doctor doctor = doctorRepository.findByDoctorIdAndActiveTrue(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException(DOCTOR_NOT_FOUND, "doctorId", doctorId));
        return doctorMapper.toResponse(doctor);
    }

    @Override
    @Transactional
    public DoctorResponse updateDoctor(Long id, DoctorRequest request) {
        log.info("Updating doctor with id: {}", id);
        Doctor doctor = findActiveDoctorById(id);

        // Check email conflict (only if changed)
        if (!doctor.getEmail().equals(request.getEmail())
                && doctorRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already in use: " + request.getEmail());
        }

        doctorMapper.updateEntity(request, doctor);
        Doctor updated = doctorRepository.save(doctor);
        return doctorMapper.toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteDoctor(Long id) {
        log.info("Soft deleting doctor with id: {}", id);
        Doctor doctor = findActiveDoctorById(id);
        doctor.setActive(false);
        doctorRepository.save(doctor);
    }

    @Override
    public PagedResponse<DoctorResponse> getAllDoctors(Pageable pageable) {
        Page<DoctorResponse> page = doctorRepository.findByActiveTrue(pageable)
                .map(doctorMapper::toResponse);
        return PagedResponse.from(page);
    }

    @Override
    public PagedResponse<DoctorResponse> getDoctorsByDepartment(Department department, Pageable pageable) {
        Page<DoctorResponse> page = doctorRepository.findByDepartmentAndActiveTrue(department, pageable)
                .map(doctorMapper::toResponse);
        return PagedResponse.from(page);
    }

    @Override
    public PagedResponse<DoctorResponse> searchDoctors(String search, Pageable pageable) {
        Page<DoctorResponse> page = doctorRepository.searchDoctors(search, pageable)
                .map(doctorMapper::toResponse);
        return PagedResponse.from(page);
    }

    // ─── private helpers ───────────────────────────────────────────────────────

    private Doctor findActiveDoctorById(Long id) {
        return doctorRepository.findById(id)
                .filter(Doctor::isActive)
                .orElseThrow(() -> new ResourceNotFoundException(DOCTOR_NOT_FOUND, ID_FIELD, id));
    }

    private String generateDoctorId() {
        String year = LocalDate.now().format(DateTimeFormatter.ofPattern("yy"));
        return "DOC-" + year + "-" + DOCTOR_COUNTER.getAndIncrement();
    }
}
