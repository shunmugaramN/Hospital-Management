package com.hospital.service;

import com.hospital.model.dto.OutPatientRequest;
import com.hospital.model.dto.OutPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import org.springframework.data.domain.Pageable;

public interface OutPatientService {
    OutPatientResponse registerOutPatient(OutPatientRequest request);
    OutPatientResponse getOutPatientById(Long id);
    OutPatientResponse getOutPatientByPatientId(String patientId);
    OutPatientResponse updateOutPatient(Long id, OutPatientRequest request);
    void deleteOutPatient(Long id);
    PagedResponse<OutPatientResponse> getAllOutPatients(Pageable pageable);
    PagedResponse<OutPatientResponse> getOutPatientsByStatus(PatientStatus status, Pageable pageable);
    PagedResponse<OutPatientResponse> getOutPatientsByDepartment(Department department, Pageable pageable);
    PagedResponse<OutPatientResponse> getOutPatientsByDoctor(Long doctorId, Pageable pageable);
    PagedResponse<OutPatientResponse> searchOutPatients(String search, Pageable pageable);
}
