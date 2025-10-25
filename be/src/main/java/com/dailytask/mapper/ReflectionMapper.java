package com.dailytask.mapper;

import com.dailytask.dto.request.CreateReflectionRequest;
import com.dailytask.dto.request.UpdateReflectionRequest;
import com.dailytask.dto.response.ReflectionResponse;
import com.dailytask.entity.Reflection;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ReflectionMapper {

    @Mapping(source = "user.username", target = "username")
    ReflectionResponse toResponse(Reflection reflection);
    
    List<ReflectionResponse> toResponseList(List<Reflection> reflections);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "user", ignore = true)
    Reflection toEntity(CreateReflectionRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "date", ignore = true)
    
    @Mapping(target = "reflectionText", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "energyRating", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(UpdateReflectionRequest request, @MappingTarget Reflection reflection);
}