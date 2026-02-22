package com.hospital.service.impl;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.NurseMapper;
import com.hospital.model.dto.NurseRequest;
import com.hospital.model.dto.NurseResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.Nurse;
import com.hospital.model.enums.Department;
import com.hospital.repository.NurseRepository;
import com.hospital.service.NurseService;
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
public class NurseServiceImpl implements NurseService {

    private static final String NURSE_NOT_FOUND = "Nurse";
    private static final String ID_FIELD = "id";

    private final NurseRepository nurseRepository;
    private final NurseMapper nurseMapper;

    private static final AtomicLong NURSE_COUNTER = new AtomicLong(2000);

    @Override
    @Transactional
    public NurseResponse createNurse(NurseRequest request) {
        log.info("Creating nurse with email: {}", request.getEmail());
        if (nurseRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Nurse already exists with email: " + request.getEmail());
        }
        if (nurseRepository.existsByLicenseNumber(request.getLicenseNumber())) {
            throw new DuplicateResourceException("Nurse already registered with license: " + request.getLicenseNumber());
        }
        Nurse nurse = nurseMapper.toEntity(request);
        nurse.setNurseId(generateNurseId());
        return nurseMapper.toResponse(nurseRepository.save(nurse));
    }

    @Override
    public NurseResponse getNurseById(Long id) {
        return nurseMapper.toResponse(findActiveNurseById(id));
    }

    @Override
    public NurseResponse getNurseByNurseId(String nurseId) {
        Nurse nurse = nurseRepository.findByNurseIdAndActiveTrue(nurseId)
                .orElseThrow(() -> new ResourceNotFoundException(NURSE_NOT_FOUND, "nurseId", nurseId));
        return nurseMapper.toResponse(nurse);
    }

    @Override
    @Transactional
    public NurseResponse updateNurse(Long id, NurseRequest request) {
        Nurse nurse = findActiveNurseById(id);
        if (!nurse.getEmail().equals(request.getEmail())
                && nurseRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already in use: " + request.getEmail());
        }
        nurseMapper.updateEntity(request, nurse);
        return nurseMapper.toResponse(nurseRepository.save(nurse));
    }

    @Override
    @Transactional
    public void deleteNurse(Long id) {
        Nurse nurse = findActiveNurseById(id);
        nurse.setActive(false);
        nurseRepository.save(nurse);
    }

    @Override
    public PagedResponse<NurseResponse> getAllNurses(Pageable pageable) {
        return PagedResponse.from(nurseRepository.findByActiveTrue(pageable).map(nurseMapper::toResponse));
    }

    @Override
    public PagedResponse<NurseResponse> getNursesByDepartment(Department department, Pageable pageable) {
        return PagedResponse.from(nurseRepository.findByDepartmentAndActiveTrue(department, pageable)
                .map(nurseMapper::toResponse));
    }

    @Override
    public PagedResponse<NurseResponse> searchNurses(String search, Pageable pageable) {
        return PagedResponse.from(nurseRepository.searchNurses(search, pageable).map(nurseMapper::toResponse));
    }

    private Nurse findActiveNurseById(Long id) {
        return nurseRepository.findById(id)
                .filter(Nurse::isActive)
                .orElseThrow(() -> new ResourceNotFoundException(NURSE_NOT_FOUND, ID_FIELD, id));
    }

    private String generateNurseId() {
        String year = LocalDate.now().format(DateTimeFormatter.ofPattern("yy"));
        return "NRS-" + year + "-" + NURSE_COUNTER.getAndIncrement();
    }
}
