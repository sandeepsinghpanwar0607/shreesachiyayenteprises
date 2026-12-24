package com.sse.catalogue;

import jakarta.validation.Valid;
import jakarta.transaction.Transactional;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final ProductRepository products;
    private final CategoryRepository cats;
    private final InquiryRepository inquiries;
    private final EmailService email;

    public PublicController(
            ProductRepository p,
            CategoryRepository c,
            InquiryRepository i,
            EmailService e) {

        products = p;
        cats = c;
        inquiries = i;
        email = e;
    }

    // Nested Category DTO
    public static class CategoryResponse {

        public Long id;
        public String name;
        public String description;

        public List<CategoryResponse> children = new ArrayList<>();

        public CategoryResponse(Category category) {
            this.id = category.id;
            this.name = category.name;
            this.description = category.description;
        }
    }

    // Get Nested Categories
    @GetMapping("/categories")
    @Transactional
    public List<CategoryResponse> categories() {

        List<Category> allCategories =
                cats.findAll(Sort.by("id"));

        Map<Long, CategoryResponse> categoryMap =
                new LinkedHashMap<>();

        // Create DTO objects
        for (Category category : allCategories) {

            categoryMap.put(
                    category.id,
                    new CategoryResponse(category)
            );
        }

        List<CategoryResponse> rootCategories =
                new ArrayList<>();

        // Build Parent Child Relationship
        for (Category category : allCategories) {

            CategoryResponse current =
                    categoryMap.get(category.id);

            if (category.parent == null) {

                rootCategories.add(current);

            } else {

                Long parentId = category.parent.id;

                CategoryResponse parent =
                        categoryMap.get(parentId);

                if (parent != null) {

                    parent.children.add(current);

                } else {

                    rootCategories.add(current);

                }
            }
        }

        return rootCategories;
    }

    // Get All Products
    @GetMapping("/products")
    public List<Product> list(
            @RequestParam(required = false) Long category,
            @RequestParam(defaultValue = "") String q) {

        return products.search(category, q.trim());
    }

    // Featured Products
    @GetMapping("/products/featured")
    public List<Product> featured() {

        return products.findByFeaturedTrueOrderByIdDesc();
    }

    // Single Product
    @GetMapping("/products/{id}")
    public Product one(@PathVariable Long id) {

        return products.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Product not found"
                        )
                );
    }

    // Customer Inquiry
    @PostMapping("/inquiries")
    public Map<String, Object> inquire(
            @Valid @RequestBody Dtos.InquiryReq r) {

        Inquiry q = new Inquiry();

        q.customerName = r.customerName();
        q.companyName = r.companyName();
        q.email = r.email();
        q.mobile = r.mobile();

        q.productName = r.productName();
        q.modelNumber = r.modelNumber();
        q.quantity = r.quantity();
        q.message = r.message();

        q.type = "CONTACT".equalsIgnoreCase(r.type())
                ? "CONTACT"
                : "PRODUCT";

        q = inquiries.save(q);

        boolean sent = email.send(q);

        return Map.of(
                "id", q.id,
                "emailSent", sent
        );
    }
}