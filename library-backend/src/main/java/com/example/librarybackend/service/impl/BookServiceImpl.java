package com.example.librarybackend.service.impl;

import com.example.librarybackend.dto.BookRequest;
import com.example.librarybackend.entity.Book;
import com.example.librarybackend.exception.ResourceNotFoundException;
import com.example.librarybackend.repository.BookRepository;
import com.example.librarybackend.service.BookService;
import com.example.librarybackend.service.FileStorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BookServiceImpl implements BookService {
    private final BookRepository bookRepository;
    private final FileStorageService fileStorageService;

    @Override
    public Page<Book> getBooks(String keyword, int page, int size, String sortBy, String sortDir) {
        Sort.Direction direction = "desc".equalsIgnoreCase(sortDir) ? Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, resolveSortField(sortBy)));
        String normalizedKeyword = keyword == null ? "" : keyword.trim();

        if (normalizedKeyword.isEmpty()) {
            return bookRepository.findAll(pageable);
        }

        return bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                normalizedKeyword,
                normalizedKeyword,
                normalizedKeyword,
                pageable
        );
    }

    @Override
    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Khong tim thay sach voi id = " + id));
    }

    @Override
    public Book createBook(BookRequest request) {
        Book book = Book.builder()
                .title(request.getTitle().trim())
                .author(request.getAuthor().trim())
                .category(normalizeText(request.getCategory()))
                .publisher(normalizeText(request.getPublisher()))
                .publishedYear(request.getPublishedYear())
                .quantity(request.getQuantity())
                .description(normalizeText(request.getDescription()))
                .imageUrl(resolveImageUrl(request, null))
                .build();

        return bookRepository.save(book);
    }

    @Override
    public Book updateBook(Long id, BookRequest request) {
        Book book = getBookById(id);

        book.setTitle(request.getTitle().trim());
        book.setAuthor(request.getAuthor().trim());
        book.setCategory(normalizeText(request.getCategory()));
        book.setPublisher(normalizeText(request.getPublisher()));
        book.setPublishedYear(request.getPublishedYear());
        book.setQuantity(request.getQuantity());
        book.setDescription(normalizeText(request.getDescription()));
        book.setImageUrl(resolveImageUrl(request, book.getImageUrl()));

        return bookRepository.save(book);
    }

    @Override
    public void deleteBook(Long id) {
        Book book = getBookById(id);
        fileStorageService.deleteIfStored(book.getImageUrl());
        bookRepository.delete(book);
    }

    private String resolveSortField(String sortBy) {
        return switch (sortBy) {
            case "publishedYear" -> "publishedYear";
            case "author" -> "author";
            case "quantity" -> "quantity";
            case "createdAt" -> "createdAt";
            default -> "title";
        };
    }

    private String normalizeText(String value) {
        if (value == null) {
            return null;
        }

        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private String resolveImageUrl(BookRequest request, String currentImageUrl) {
        if (request.getImageFile() != null && !request.getImageFile().isEmpty()) {
            fileStorageService.deleteIfStored(currentImageUrl);
            return fileStorageService.storeImage(request.getImageFile());
        }

        String imageUrl = normalizeText(request.getImageUrl());
        if (imageUrl != null) {
            return imageUrl;
        }

        return currentImageUrl;
    }
}
