package com.hospital.service;

import com.hospital.model.dto.NurseRequest;
import com.hospital.model.dto.NurseResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import org.springframework.data.domain.Pageable;

public interface NurseService {
    NurseResponse createNurse(NurseRequest request);
    NurseResponse getNurseById(Long id);
    NurseResponse getNurseByNurseId(String nurseId);
    NurseResponse updateNurse(Long id, NurseRequest request);
    void deleteNurse(Long id);
    PagedResponse<NurseResponse> getAllNurses(Pageable pageable);
    PagedResponse<NurseResponse> getNursesByDepartment(Department department, Pageable pageable);
    PagedResponse<NurseResponse> searchNurses(String search, Pageable pageable);
}
