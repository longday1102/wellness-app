package com.dailytask.dto.request;

import com.dailytask.validation.ValidUsername;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateUserRequest(
    @NotBlank(message = "Username is required")
    @ValidUsername
    @Size(min = 3, max = 255, message = "Username must be between 3 and 255 characters")
    String username,
    
    @Email(message = "Email should be valid")
    String email,
    
    @Size(max = 255, message = "Full name must not exceed 255 characters")
    String fullName
) {
} 