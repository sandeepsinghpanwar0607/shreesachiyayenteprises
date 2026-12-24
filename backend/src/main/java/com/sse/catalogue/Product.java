package com.sse.catalogue;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.*;
@Entity
public class Product {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
  @Column(nullable = false) public String name;
  public String brand;
  @Column(nullable = false) public String modelNumber;
  @Column(length = 500) public String shortDescription;
  @Column(columnDefinition = "TEXT") public String description;
  @ManyToOne(fetch = FetchType.EAGER) public Category category;
  @Convert(converter = Converters.ListConv.class) @Column(columnDefinition = "TEXT") public List<String> images = new ArrayList<>();
  @Convert(converter = Converters.ListConv.class) @Column(columnDefinition = "TEXT") public List<String> features = new ArrayList<>();
  @Convert(converter = Converters.ListConv.class) @Column(columnDefinition = "TEXT") public List<String> applications = new ArrayList<>();
  @Convert(converter = Converters.ListConv.class) @Column(columnDefinition = "TEXT") public List<String> benefits = new ArrayList<>();
  @Convert(converter = Converters.MapConv.class) @Column(columnDefinition = "TEXT") public Map<String,String> specs = new LinkedHashMap<>();
  public String datasheetUrl;
  public boolean featured;
  public LocalDateTime createdAt = LocalDateTime.now();
}
