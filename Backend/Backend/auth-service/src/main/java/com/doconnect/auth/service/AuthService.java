package com.doconnect.auth.service;

import com.doconnect.auth.dto.*;

import java.util.List;

public interface AuthService {

    MessageResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    LoginResponse googleLogin(GoogleAuthRequest request);

    UserProfileResponse getProfile(String username);

    UserProfileResponse updateProfile(String username, UserProfileUpdateRequest request);

    List<UserProfileResponse> getAllUsers();

    MessageResponse activateUser(Long id);

    MessageResponse deactivateUser(Long id);

    UserProfileResponse getUserById(Long id);
}
