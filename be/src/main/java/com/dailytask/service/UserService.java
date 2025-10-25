package com.dailytask.service;

import com.dailytask.dto.request.CreateUserRequest;
import com.dailytask.dto.request.UpdateUserRequest;
import com.dailytask.dto.response.UserResponse;

import java.util.List;
import java.util.Optional;

public interface UserService {
    
    List<UserResponse> getAllUsers();
    
    Optional<UserResponse> getUserById(Long id);
    
    UserResponse createUser(CreateUserRequest request);
    
    Optional<UserResponse> updateUser(Long id, UpdateUserRequest request);
    
    boolean deleteUser(Long id);
    
    Optional<UserResponse> getUserByUsername(String username);
    
    Optional<UserResponse> getUserByEmail(String email);

    // Thêm các phương thức mới cho test
    List<UserResponse> searchUsers(String searchTerm);
    
    boolean existsByUsername(String username);
}