package com.hospital.repository;

import com.hospital.model.entity.Doctor;
import com.hospital.model.enums.Department;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for Doctor entity.
 */
@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByEmailAndActiveTrue(String email);

    Optional<Doctor> findByDoctorIdAndActiveTrue(String doctorId);

    Optional<Doctor> findByLicenseNumberAndActiveTrue(String licenseNumber);

    boolean existsByEmail(String email);

    boolean existsByLicenseNumber(String licenseNumber);

    Page<Doctor> findByActiveTrue(Pageable pageable);

    Page<Doctor> findByDepartmentAndActiveTrue(Department department, Pageable pageable);

    @Query("SELECT d FROM Doctor d WHERE d.active = true AND " +
           "(LOWER(d.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(d.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(d.specialization) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Doctor> searchDoctors(@Param("search") String search, Pageable pageable);
}
