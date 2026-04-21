package com.example.librarybackend.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookRequest {
    @NotBlank(message = "Ten sach khong duoc de trong")
    @Size(max = 180, message = "Ten sach toi da 180 ky tu")
    private String title;

    @NotBlank(message = "Tac gia khong duoc de trong")
    @Size(max = 120, message = "Tac gia toi da 120 ky tu")
    private String author;

    @Size(max = 100, message = "The loai toi da 100 ky tu")
    private String category;

    @Size(max = 120, message = "Nha xuat ban toi da 120 ky tu")
    private String publisher;

    @NotNull(message = "Nam xuat ban khong duoc de trong")
    @Min(value = 1000, message = "Nam xuat ban khong hop le")
    @Max(value = 2100, message = "Nam xuat ban khong hop le")
    private Integer publishedYear;

    @NotNull(message = "So luong khong duoc de trong")
    @Min(value = 0, message = "So luong khong duoc am")
    @Max(value = 100000, message = "So luong qua lon")
    private Integer quantity;

    @Size(max = 2000, message = "Mo ta toi da 2000 ky tu")
    private String description;

    @Size(max = 255, message = "Duong dan anh toi da 255 ky tu")
    private String imageUrl;

    private MultipartFile imageFile;
}
