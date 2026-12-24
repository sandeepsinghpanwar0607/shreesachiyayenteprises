package com.sse.catalogue;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
public class Inquiry {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
  public String customerName, companyName, email, mobile, productName, modelNumber, quantity;
  @Column(columnDefinition = "TEXT") public String message;
  public String type = "PRODUCT";
  public String status = "NEW";
  public LocalDateTime createdAt = LocalDateTime.now();
}
