package com.smartspace.lms.model;

import lombok.Data;
import java.time.LocalDate;

@Data
public class Book {
    private String id;
    private String title;
    private String author;
    private String isbn;
    private boolean isAvailable;
    private LocalDate dueDate;
}
