package com.smartspace.lms.service;

import com.smartspace.lms.model.Book;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
public class LibraryService {
    private List<Book> books = new ArrayList<>();

    public List<Book> findAllBooks() {
        return books;
    }

    public Book borrowBook(String bookId, String userId) {
        // Logic to borrow book
        return null; 
    }
}
