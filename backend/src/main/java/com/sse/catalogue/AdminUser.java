package com.sse.catalogue;
import jakarta.persistence.*;
@Entity
public class AdminUser {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
  @Column(unique = true, nullable = false) public String username;
  @Column(nullable = false) public String passwordHash;
}
