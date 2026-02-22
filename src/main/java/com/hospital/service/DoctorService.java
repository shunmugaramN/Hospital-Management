package com.hospital.service;

import com.hospital.model.dto.DoctorRequest;
import com.hospital.model.dto.DoctorResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import org.springframework.data.domain.Pageable;

/**
 * Service interface for Doctor operations.
 */
public interface DoctorService {

    DoctorResponse createDoctor(DoctorRequest request);

    DoctorResponse getDoctorById(Long id);

    DoctorResponse getDoctorByDoctorId(String doctorId);

    DoctorResponse updateDoctor(Long id, DoctorRequest request);

    void deleteDoctor(Long id);

    PagedResponse<DoctorResponse> getAllDoctors(Pageable pageable);

    PagedResponse<DoctorResponse> getDoctorsByDepartment(Department department, Pageable pageable);

    PagedResponse<DoctorResponse> searchDoctors(String search, Pageable pageable);
}
