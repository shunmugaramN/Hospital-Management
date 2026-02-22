package com.hospital.service;

import com.hospital.model.dto.InPatientRequest;
import com.hospital.model.dto.InPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import org.springframework.data.domain.Pageable;

public interface InPatientService {
    InPatientResponse admitPatient(InPatientRequest request);
    InPatientResponse getInPatientById(Long id);
    InPatientResponse getInPatientByPatientId(String patientId);
    InPatientResponse updateInPatient(Long id, InPatientRequest request);
    InPatientResponse dischargePatient(Long id);
    void deleteInPatient(Long id);
    PagedResponse<InPatientResponse> getAllInPatients(Pageable pageable);
    PagedResponse<InPatientResponse> getInPatientsByStatus(PatientStatus status, Pageable pageable);
    PagedResponse<InPatientResponse> getInPatientsByDepartment(Department department, Pageable pageable);
    PagedResponse<InPatientResponse> getInPatientsByDoctor(Long doctorId, Pageable pageable);
    PagedResponse<InPatientResponse> searchInPatients(String search, Pageable pageable);
}
