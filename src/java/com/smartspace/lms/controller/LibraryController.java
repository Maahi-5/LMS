package com.smartspace.lms.controller;

import com.smartspace.lms.model.Book;
import com.smartspace.lms.service.LibraryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/library")
public class LibraryController {

    @Autowired
    private LibraryService libraryService;

    @GetMapping("/books")
    public List<Book> getAllBooks() {
        return libraryService.findAllBooks();
    }

    @PostMapping("/borrow/{bookId}")
    public Book borrowBook(@PathVariable String bookId, @RequestParam String userId) {
        return libraryService.borrowBook(bookId, userId);
    }
}
