package com.hospital.controller;

import com.hospital.model.dto.ApiResponse;
import com.hospital.model.dto.NurseRequest;
import com.hospital.model.dto.NurseResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.service.NurseService;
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
 * REST controller for Nurse management.
 * Base path: /api/nurses
 */
@RestController
@RequestMapping("/nurses")
@RequiredArgsConstructor
@Tag(name = "Nurse Management", description = "APIs for managing hospital nursing staff")
public class NurseController {

    private final NurseService nurseService;

    @PostMapping
    @Operation(summary = "Register a new nurse")
    public ResponseEntity<ApiResponse<NurseResponse>> createNurse(@Valid @RequestBody NurseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created("Nurse registered successfully", nurseService.createNurse(request)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get nurse by ID")
    public ResponseEntity<ApiResponse<NurseResponse>> getNurseById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Nurse retrieved", nurseService.getNurseById(id)));
    }

    @GetMapping("/code/{nurseId}")
    @Operation(summary = "Get nurse by Nurse ID code")
    public ResponseEntity<ApiResponse<NurseResponse>> getNurseByNurseId(@PathVariable String nurseId) {
        return ResponseEntity.ok(ApiResponse.success("Nurse retrieved", nurseService.getNurseByNurseId(nurseId)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update nurse details")
    public ResponseEntity<ApiResponse<NurseResponse>> updateNurse(
            @PathVariable Long id, @Valid @RequestBody NurseRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Nurse updated", nurseService.updateNurse(id, request)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Soft delete a nurse")
    public ResponseEntity<ApiResponse<Void>> deleteNurse(@PathVariable Long id) {
        nurseService.deleteNurse(id);
        return ResponseEntity.ok(ApiResponse.success("Nurse deactivated", null));
    }

    @GetMapping
    @Operation(summary = "Get all nurses (paginated)")
    public ResponseEntity<ApiResponse<PagedResponse<NurseResponse>>> getAllNurses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "firstName") String sortBy) {
        return ResponseEntity.ok(ApiResponse.success("Nurses retrieved",
                nurseService.getAllNurses(PageRequest.of(page, size, Sort.by(sortBy)))));
    }

    @GetMapping("/department/{department}")
    @Operation(summary = "Get nurses by department")
    public ResponseEntity<ApiResponse<PagedResponse<NurseResponse>>> getNursesByDepartment(
            @PathVariable Department department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Nurses retrieved",
                nurseService.getNursesByDepartment(department, PageRequest.of(page, size))));
    }

    @GetMapping("/search")
    @Operation(summary = "Search nurses by name")
    public ResponseEntity<ApiResponse<PagedResponse<NurseResponse>>> searchNurses(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results",
                nurseService.searchNurses(q, PageRequest.of(page, size))));
    }
}
