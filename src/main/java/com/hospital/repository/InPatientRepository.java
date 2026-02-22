package com.hospital.repository;

import com.hospital.model.entity.InPatient;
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
 * Repository interface for InPatient entity.
 */
@Repository
public interface InPatientRepository extends JpaRepository<InPatient, Long> {

    Optional<InPatient> findByPatientIdAndActiveTrue(String patientId);

    boolean existsByEmail(String email);

    Page<InPatient> findByActiveTrue(Pageable pageable);

    Page<InPatient> findByStatusAndActiveTrue(PatientStatus status, Pageable pageable);

    Page<InPatient> findByDepartmentAndActiveTrue(Department department, Pageable pageable);

    Page<InPatient> findByAttendingDoctorIdAndActiveTrue(Long doctorId, Pageable pageable);

    @Query("SELECT ip FROM InPatient ip WHERE ip.active = true AND " +
           "(LOWER(ip.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(ip.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "ip.patientId LIKE CONCAT('%', :search, '%'))")
    Page<InPatient> searchInPatients(@Param("search") String search, Pageable pageable);
}
