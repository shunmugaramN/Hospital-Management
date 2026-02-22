package com.hospital.controller;

import com.hospital.model.dto.ApiResponse;
import com.hospital.model.dto.InPatientRequest;
import com.hospital.model.dto.InPatientResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import com.hospital.service.InPatientService;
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
 * REST controller for InPatient management.
 * Base path: /api/in-patients
 */
@RestController
@RequestMapping("/in-patients")
@RequiredArgsConstructor
@Tag(name = "InPatient Management", description = "APIs for managing admitted (in-patient) records")
public class InPatientController {

    private final InPatientService inPatientService;

    public InPatientController(InPatientService inPatientService) {
        this.inPatientService = inPatientService;
    }

    @PostMapping
    @Operation(summary = "Admit a new in-patient")
    public ResponseEntity<ApiResponse<InPatientResponse>> admitPatient(@Valid @RequestBody InPatientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("Patient admitted successfully", inPatientService.admitPatient(request)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get in-patient by ID")
    public ResponseEntity<ApiResponse<InPatientResponse>> getInPatientById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("InPatient retrieved", inPatientService.getInPatientById(id)));
    }

    @GetMapping("/code/{patientId}")
    @Operation(summary = "Get in-patient by Patient ID code")
    public ResponseEntity<ApiResponse<InPatientResponse>> getInPatientByPatientId(@PathVariable String patientId) {
        return ResponseEntity.ok(ApiResponse.success("InPatient retrieved", inPatientService.getInPatientByPatientId(patientId)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update in-patient details")
    public ResponseEntity<ApiResponse<InPatientResponse>> updateInPatient(
            @PathVariable Long id, @Valid @RequestBody InPatientRequest request) {
        return ResponseEntity.ok(ApiResponse.success("InPatient updated", inPatientService.updateInPatient(id, request)));
    }

    @PatchMapping("/{id}/discharge")
    @Operation(summary = "Discharge an in-patient")
    public ResponseEntity<ApiResponse<InPatientResponse>> dischargePatient(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Patient discharged successfully", inPatientService.dischargePatient(id)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Soft delete an in-patient record")
    public ResponseEntity<ApiResponse<Void>> deleteInPatient(@PathVariable Long id) {
        inPatientService.deleteInPatient(id);
        return ResponseEntity.ok(ApiResponse.success("InPatient record removed", null));
    }

    @GetMapping
    @Operation(summary = "Get all in-patients (paginated)")
    public ResponseEntity<ApiResponse<PagedResponse<InPatientResponse>>> getAllInPatients(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "admissionDate") String sortBy) {
        return ResponseEntity.ok(ApiResponse.success("InPatients retrieved",
                inPatientService.getAllInPatients(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, sortBy)))));
    }

    @GetMapping("/status/{status}")
    @Operation(summary = "Get in-patients by status")
    public ResponseEntity<ApiResponse<PagedResponse<InPatientResponse>>> getByStatus(
            @PathVariable PatientStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("InPatients retrieved",
                inPatientService.getInPatientsByStatus(status, PageRequest.of(page, size))));
    }

    @GetMapping("/department/{department}")
    @Operation(summary = "Get in-patients by department")
    public ResponseEntity<ApiResponse<PagedResponse<InPatientResponse>>> getByDepartment(
            @PathVariable Department department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("InPatients retrieved",
                inPatientService.getInPatientsByDepartment(department, PageRequest.of(page, size))));
    }

    @GetMapping("/doctor/{doctorId}")
    @Operation(summary = "Get in-patients under a specific doctor")
    public ResponseEntity<ApiResponse<PagedResponse<InPatientResponse>>> getByDoctor(
            @PathVariable Long doctorId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("InPatients retrieved",
                inPatientService.getInPatientsByDoctor(doctorId, PageRequest.of(page, size))));
    }

    @GetMapping("/search")
    @Operation(summary = "Search in-patients by name or patient ID")
    public ResponseEntity<ApiResponse<PagedResponse<InPatientResponse>>> searchInPatients(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results",
                inPatientService.searchInPatients(q, PageRequest.of(page, size))));
    }
}
