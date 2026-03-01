package com.hospital.controller;

import com.hospital.model.dto.ApiResponse;
import com.hospital.model.dto.DoctorRequest;
import com.hospital.model.dto.DoctorResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.service.DoctorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for Doctor management.
 * Base path: /api/doctors
 */
@RestController
@RequestMapping("/doctors")
@RequiredArgsConstructor
@Tag(name = "Doctor Management", description = "APIs for managing hospital doctors")
public class DoctorController {

    private final DoctorService doctorService;

    // public DoctorController(DoctorService doctorService) {
    //     this.doctorService = doctorService;
    // }

    @PostMapping
    @Operation(summary = "Register a new doctor", description = "Creates a new doctor record")
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "201", description = "Doctor created successfully"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid input"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Doctor already exists")
    })
    public ResponseEntity<ApiResponse<DoctorResponse>> createDoctor(
            @Valid @RequestBody DoctorRequest request) {
        DoctorResponse response = doctorService.createDoctor(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("Doctor registered successfully", response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get doctor by ID")
    public ResponseEntity<ApiResponse<DoctorResponse>> getDoctorById(
            @Parameter(description = "Doctor database ID") @PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Doctor retrieved successfully", doctorService.getDoctorById(id)));
    }

    @GetMapping("/code/{doctorId}")
    @Operation(summary = "Get doctor by Doctor ID code (e.g. DOC-24-1000)")
    public ResponseEntity<ApiResponse<DoctorResponse>> getDoctorByDoctorId(
            @PathVariable String doctorId) {
        return ResponseEntity.ok(ApiResponse.success("Doctor retrieved successfully", doctorService.getDoctorByDoctorId(doctorId)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update doctor details")
    public ResponseEntity<ApiResponse<DoctorResponse>> updateDoctor(
            @PathVariable Long id,
            @Valid @RequestBody DoctorRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Doctor updated successfully", doctorService.updateDoctor(id, request)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Soft delete a doctor")
    public ResponseEntity<ApiResponse<Void>> deleteDoctor(@PathVariable Long id) {
        doctorService.deleteDoctor(id);
        return ResponseEntity.ok(ApiResponse.success("Doctor deactivated successfully", null));
    }

    @GetMapping
    @Operation(summary = "Get all active doctors (paginated)")
    public ResponseEntity<ApiResponse<PagedResponse<DoctorResponse>>> getAllDoctors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "firstName") String sortBy) {
        PagedResponse<DoctorResponse> result = doctorService.getAllDoctors(
                PageRequest.of(page, size, Sort.by(sortBy)));
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved successfully", result));
    }

    @GetMapping("/department/{department}")
    @Operation(summary = "Get doctors by department")
    public ResponseEntity<ApiResponse<PagedResponse<DoctorResponse>>> getDoctorsByDepartment(
            @PathVariable Department department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Doctors retrieved", doctorService.getDoctorsByDepartment(
                department, PageRequest.of(page, size))));
    }

    @GetMapping("/search")
    @Operation(summary = "Search doctors by name or specialization")
    public ResponseEntity<ApiResponse<PagedResponse<DoctorResponse>>> searchDoctors(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results", doctorService.searchDoctors(
                q, PageRequest.of(page, size))));
    }
}
