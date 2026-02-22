package com.hospital.repository;

import com.hospital.model.entity.Nurse;
import com.hospital.model.enums.Department;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for Nurse entity.
 */
@Repository
public interface NurseRepository extends JpaRepository<Nurse, Long> {

    Optional<Nurse> findByEmailAndActiveTrue(String email);

    Optional<Nurse> findByNurseIdAndActiveTrue(String nurseId);

    boolean existsByEmail(String email);

    boolean existsByLicenseNumber(String licenseNumber);

    Page<Nurse> findByActiveTrue(Pageable pageable);

    Page<Nurse> findByDepartmentAndActiveTrue(Department department, Pageable pageable);

    @Query("SELECT n FROM Nurse n WHERE n.active = true AND " +
           "(LOWER(n.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(n.lastName) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Nurse> searchNurses(@Param("search") String search, Pageable pageable);
}
