package com.hospital.mapper;

import com.hospital.model.dto.NurseRequest;
import com.hospital.model.dto.NurseResponse;
import com.hospital.model.entity.Nurse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring",
        nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface NurseMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "nurseId", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "active", ignore = true)
    Nurse toEntity(NurseRequest request);

    NurseResponse toResponse(Nurse nurse);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "nurseId", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "active", ignore = true)
    void updateEntity(NurseRequest request, @MappingTarget Nurse nurse);
}
