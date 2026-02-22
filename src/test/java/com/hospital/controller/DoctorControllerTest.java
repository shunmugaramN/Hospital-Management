package com.hospital.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hospital.model.dto.ApiResponse;
import com.hospital.model.dto.DoctorRequest;
import com.hospital.model.dto.DoctorResponse;
import com.hospital.model.dto.PagedResponse;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.EmployeeType;
import com.hospital.model.enums.Gender;
import com.hospital.service.DoctorService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Controller layer tests for DoctorController.
 * Uses MockMvc + @WebMvcTest slice for fast, isolated tests.
 */
@WebMvcTest(DoctorController.class)
@DisplayName("Doctor Controller Tests")
class DoctorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private DoctorService doctorService;

    private DoctorRequest validRequest;
    private DoctorResponse doctorResponse;

    @BeforeEach
    void setUp() {
        validRequest = new DoctorRequest();
        validRequest.setFirstName("John");
        validRequest.setLastName("Smith");
        validRequest.setEmail("john.smith@hospital.com");
        validRequest.setPhone("+919876543210");
        validRequest.setGender(Gender.MALE);
        validRequest.setDateOfBirth(LocalDate.of(1980, 5, 15));
        validRequest.setDepartment(Department.CARDIOLOGY);
        validRequest.setSpecialization("Interventional Cardiology");
        validRequest.setLicenseNumber("MCI-2024-12345");
        validRequest.setYearsOfExperience(10);
        validRequest.setEmployeeType(EmployeeType.FULL_TIME);

        doctorResponse = new DoctorResponse();
        doctorResponse.setId(1L);
        doctorResponse.setDoctorId("DOC-24-1000");
        doctorResponse.setFirstName("John");
        doctorResponse.setLastName("Smith");
        doctorResponse.setEmail("john.smith@hospital.com");
        doctorResponse.setDepartment(Department.CARDIOLOGY);
        doctorResponse.setActive(true);
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("POST /doctors - Should create doctor and return 201")
    void createDoctor_ValidRequest_Returns201() throws Exception {
        when(doctorService.createDoctor(any(DoctorRequest.class))).thenReturn(doctorResponse);

        mockMvc.perform(post("/doctors")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                .andDo(print())
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value(201))
                .andExpect(jsonPath("$.data.doctorId").value("DOC-24-1000"))
                .andExpect(jsonPath("$.data.email").value("john.smith@hospital.com"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("POST /doctors - Should return 400 when request is invalid")
    void createDoctor_InvalidRequest_Returns400() throws Exception {
        DoctorRequest invalidRequest = new DoctorRequest(); // missing required fields

        mockMvc.perform(post("/doctors")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser
    @DisplayName("GET /doctors/{id} - Should return doctor by ID")
    void getDoctorById_ValidId_Returns200() throws Exception {
        when(doctorService.getDoctorById(1L)).thenReturn(doctorResponse);

        mockMvc.perform(get("/doctors/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.id").value(1))
                .andExpect(jsonPath("$.data.firstName").value("John"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("PUT /doctors/{id} - Should update doctor and return 200")
    void updateDoctor_ValidRequest_Returns200() throws Exception {
        when(doctorService.updateDoctor(eq(1L), any(DoctorRequest.class))).thenReturn(doctorResponse);

        mockMvc.perform(put("/doctors/1")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.doctorId").value("DOC-24-1000"));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("DELETE /doctors/{id} - Should soft delete doctor and return 200")
    void deleteDoctor_ValidId_Returns200() throws Exception {
        doNothing().when(doctorService).deleteDoctor(1L);

        mockMvc.perform(delete("/doctors/1").with(csrf()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Doctor deactivated successfully"));
    }

    @Test
    @WithMockUser
    @DisplayName("GET /doctors - Should return paginated doctor list")
    void getAllDoctors_Returns200() throws Exception {
        PagedResponse<DoctorResponse> pagedResponse = PagedResponse.<DoctorResponse>builder()
                .content(List.of(doctorResponse))
                .pageNumber(0)
                .pageSize(10)
                .totalElements(1)
                .totalPages(1)
                .last(true)
                .build();

        when(doctorService.getAllDoctors(any())).thenReturn(pagedResponse);

        mockMvc.perform(get("/doctors?page=0&size=10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.content[0].doctorId").value("DOC-24-1000"))
                .andExpect(jsonPath("$.data.totalElements").value(1));
    }

    @Test
    @WithMockUser
    @DisplayName("GET /doctors/department/{department} - Should return doctors by department")
    void getDoctorsByDepartment_Returns200() throws Exception {
        PagedResponse<DoctorResponse> pagedResponse = PagedResponse.<DoctorResponse>builder()
                .content(List.of(doctorResponse))
                .totalElements(1)
                .totalPages(1)
                .build();

        when(doctorService.getDoctorsByDepartment(eq(Department.CARDIOLOGY), any())).thenReturn(pagedResponse);

        mockMvc.perform(get("/doctors/department/CARDIOLOGY"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.content").isArray());
    }

    @Test
    @WithMockUser
    @DisplayName("GET /doctors/search - Should return search results")
    void searchDoctors_Returns200() throws Exception {
        PagedResponse<DoctorResponse> pagedResponse = PagedResponse.<DoctorResponse>builder()
                .content(List.of(doctorResponse))
                .totalElements(1)
                .build();

        when(doctorService.searchDoctors(eq("John"), any())).thenReturn(pagedResponse);

        mockMvc.perform(get("/doctors/search?q=John"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.content[0].firstName").value("John"));
    }

    @Test
    @DisplayName("GET /doctors/{id} - Should return 401 when unauthenticated")
    void getDoctorById_Unauthenticated_Returns401() throws Exception {
        mockMvc.perform(get("/doctors/1"))
                .andExpect(status().isUnauthorized());
    }
}
