package com.example.librarybackend.service;

import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {
    String storeImage(MultipartFile file);
    void deleteIfStored(String imageUrl);
}
