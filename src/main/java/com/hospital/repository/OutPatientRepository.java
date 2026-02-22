package com.hospital.repository;

import com.hospital.model.entity.OutPatient;
import com.hospital.model.enums.Department;
import com.hospital.model.enums.PatientStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for OutPatient entity.
 */
@Repository
public interface OutPatientRepository extends JpaRepository<OutPatient, Long> {

    Optional<OutPatient> findByPatientIdAndActiveTrue(String patientId);

    boolean existsByEmail(String email);

    Page<OutPatient> findByActiveTrue(Pageable pageable);

    Page<OutPatient> findByStatusAndActiveTrue(PatientStatus status, Pageable pageable);

    Page<OutPatient> findByDepartmentAndActiveTrue(Department department, Pageable pageable);

    Page<OutPatient> findByDoctorIdAndActiveTrue(Long doctorId, Pageable pageable);

    @Query("SELECT op FROM OutPatient op WHERE op.active = true AND " +
           "(LOWER(op.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(op.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "op.patientId LIKE CONCAT('%', :search, '%'))")
    Page<OutPatient> searchOutPatients(@Param("search") String search, Pageable pageable);
}
