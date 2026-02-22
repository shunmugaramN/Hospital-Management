package com.hospital.controller;

import com.hospital.model.dto.ApiResponse;
import com.hospital.model.dto.OutPatientRequest;
import com.hospital.model.dto.OutPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import com.hospital.service.OutPatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for OutPatient management.
 * Base path: /api/out-patients
 */
@RestController
@RequestMapping("/out-patients")
@RequiredArgsConstructor
@Tag(name = "OutPatient Management", description = "APIs for managing outpatient / consultation records")
public class OutPatientController {

    private final OutPatientService outPatientService;

    @PostMapping
    @Operation(summary = "Register a new out-patient")
    public ResponseEntity<ApiResponse<OutPatientResponse>> registerOutPatient(
            @Valid @RequestBody OutPatientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("OutPatient registered successfully", outPatientService.registerOutPatient(request)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get out-patient by ID")
    public ResponseEntity<ApiResponse<OutPatientResponse>> getOutPatientById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("OutPatient retrieved", outPatientService.getOutPatientById(id)));
    }

    @GetMapping("/code/{patientId}")
    @Operation(summary = "Get out-patient by Patient ID code")
    public ResponseEntity<ApiResponse<OutPatientResponse>> getOutPatientByPatientId(@PathVariable String patientId) {
        return ResponseEntity.ok(ApiResponse.success("OutPatient retrieved", outPatientService.getOutPatientByPatientId(patientId)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update out-patient details")
    public ResponseEntity<ApiResponse<OutPatientResponse>> updateOutPatient(
            @PathVariable Long id, @Valid @RequestBody OutPatientRequest request) {
        return ResponseEntity.ok(ApiResponse.success("OutPatient updated", outPatientService.updateOutPatient(id, request)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Soft delete an out-patient record")
    public ResponseEntity<ApiResponse<Void>> deleteOutPatient(@PathVariable Long id) {
        outPatientService.deleteOutPatient(id);
        return ResponseEntity.ok(ApiResponse.success("OutPatient record removed", null));
    }

    @GetMapping
    @Operation(summary = "Get all out-patients (paginated)")
    public ResponseEntity<ApiResponse<PagedResponse<OutPatientResponse>>> getAllOutPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "appointmentDate") String sortBy) {
        return ResponseEntity.ok(ApiResponse.success("OutPatients retrieved",
                outPatientService.getAllOutPatients(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, sortBy)))));
    }

    @GetMapping("/status/{status}")
    @Operation(summary = "Get out-patients by status")
    public ResponseEntity<ApiResponse<PagedResponse<OutPatientResponse>>> getByStatus(
            @PathVariable PatientStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("OutPatients retrieved",
                outPatientService.getOutPatientsByStatus(status, PageRequest.of(page, size))));
    }

    @GetMapping("/department/{department}")
    @Operation(summary = "Get out-patients by department")
    public ResponseEntity<ApiResponse<PagedResponse<OutPatientResponse>>> getByDepartment(
            @PathVariable Department department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("OutPatients retrieved",
                outPatientService.getOutPatientsByDepartment(department, PageRequest.of(page, size))));
    }

    @GetMapping("/doctor/{doctorId}")
    @Operation(summary = "Get out-patients under a specific doctor")
    public ResponseEntity<ApiResponse<PagedResponse<OutPatientResponse>>> getByDoctor(
            @PathVariable Long doctorId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("OutPatients retrieved",
                outPatientService.getOutPatientsByDoctor(doctorId, PageRequest.of(page, size))));
    }

    @GetMapping("/search")
    @Operation(summary = "Search out-patients by name or patient ID")
    public ResponseEntity<ApiResponse<PagedResponse<OutPatientResponse>>> searchOutPatients(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results",
                outPatientService.searchOutPatients(q, PageRequest.of(page, size))));
    }
}
