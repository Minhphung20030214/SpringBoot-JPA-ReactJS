package com.example.librarybackend.service;

import com.example.librarybackend.dto.BookRequest;
import com.example.librarybackend.entity.Book;
import org.springframework.data.domain.Page;

public interface BookService {
    Page<Book> getBooks(String keyword, int page, int size, String sortBy, String sortDir);
    Book getBookById(Long id);
    Book createBook(BookRequest request);
    Book updateBook(Long id, BookRequest request);
    void deleteBook(Long id);
}
