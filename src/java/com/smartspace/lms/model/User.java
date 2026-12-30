package com.smartspace.lms.model;

import lombok.Data;
import java.util.List;

@Data
public class User {
    private String id;
    private String fullName;
    private String email;
    private Role role;
    private String password;

    public enum Role {
        STUDENT, TEACHER, LIBRARIAN, PARENT, ADMINISTRATOR
    }
}
