package com.hospital.service.impl;

import com.hospital.exception.DuplicateResourceException;
import com.hospital.exception.ResourceNotFoundException;
import com.hospital.mapper.EmployeeMapper;
import com.hospital.model.dto.EmployeeRequest;
import com.hospital.model.dto.EmployeeResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.entity.Employee;
import com.hospital.model.enums.Department;
import com.hospital.repository.EmployeeRepository;
import com.hospital.service.EmployeeService;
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
public class EmployeeServiceImpl implements EmployeeService {

    private static final String EMPLOYEE_NOT_FOUND = "Employee";
    private static final String ID_FIELD = "id";

    private final EmployeeRepository employeeRepository;
    private final EmployeeMapper employeeMapper;

    private static final AtomicLong EMPLOYEE_COUNTER = new AtomicLong(3000);

    @Override
    @Transactional
    public EmployeeResponse createEmployee(EmployeeRequest request) {
        log.info("Creating employee with email: {}", request.getEmail());
        if (employeeRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Employee already exists with email: " + request.getEmail());
        }
        Employee employee = employeeMapper.toEntity(request);
        employee.setEmployeeId(generateEmployeeId());
        return employeeMapper.toResponse(employeeRepository.save(employee));
    }

    @Override
    public EmployeeResponse getEmployeeById(Long id) {
        return employeeMapper.toResponse(findActiveEmployeeById(id));
    }

    @Override
    public EmployeeResponse getEmployeeByEmployeeId(String employeeId) {
        Employee employee = employeeRepository.findByEmployeeIdAndActiveTrue(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException(EMPLOYEE_NOT_FOUND, "employeeId", employeeId));
        return employeeMapper.toResponse(employee);
    }

    @Override
    @Transactional
    public EmployeeResponse updateEmployee(Long id, EmployeeRequest request) {
        Employee employee = findActiveEmployeeById(id);
        if (!employee.getEmail().equals(request.getEmail())
                && employeeRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already in use: " + request.getEmail());
        }
        employeeMapper.updateEntity(request, employee);
        return employeeMapper.toResponse(employeeRepository.save(employee));
    }

    @Override
    @Transactional
    public void deleteEmployee(Long id) {
        Employee employee = findActiveEmployeeById(id);
        employee.setActive(false);
        employeeRepository.save(employee);
    }

    @Override
    public PagedResponse<EmployeeResponse> getAllEmployees(Pageable pageable) {
        return PagedResponse.from(employeeRepository.findByActiveTrue(pageable).map(employeeMapper::toResponse));
    }

    @Override
    public PagedResponse<EmployeeResponse> getEmployeesByDepartment(Department department, Pageable pageable) {
        return PagedResponse.from(employeeRepository.findByDepartmentAndActiveTrue(department, pageable)
                .map(employeeMapper::toResponse));
    }

    @Override
    public PagedResponse<EmployeeResponse> searchEmployees(String search, Pageable pageable) {
        return PagedResponse.from(employeeRepository.searchEmployees(search, pageable).map(employeeMapper::toResponse));
    }

    private Employee findActiveEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .filter(Employee::isActive)
                .orElseThrow(() -> new ResourceNotFoundException(EMPLOYEE_NOT_FOUND, ID_FIELD, id));
    }

    private String generateEmployeeId() {
        String year = LocalDate.now().format(DateTimeFormatter.ofPattern("yy"));
        return "EMP-" + year + "-" + EMPLOYEE_COUNTER.getAndIncrement();
    }
}
