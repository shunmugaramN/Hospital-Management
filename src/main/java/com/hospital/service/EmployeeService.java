package com.hospital.service;

import com.hospital.model.dto.EmployeeRequest;
import com.hospital.model.dto.EmployeeResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import org.springframework.data.domain.Pageable;

public interface EmployeeService {
    EmployeeResponse createEmployee(EmployeeRequest request);
    EmployeeResponse getEmployeeById(Long id);
    EmployeeResponse getEmployeeByEmployeeId(String employeeId);
    EmployeeResponse updateEmployee(Long id, EmployeeRequest request);
    void deleteEmployee(Long id);
    PagedResponse<EmployeeResponse> getAllEmployees(Pageable pageable);
    PagedResponse<EmployeeResponse> getEmployeesByDepartment(Department department, Pageable pageable);
    PagedResponse<EmployeeResponse> searchEmployees(String search, Pageable pageable);
}
