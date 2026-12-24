package com.sse.catalogue;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    static final Set<String> STATUSES =
            Set.of("NEW", "IN_PROGRESS", "RESPONDED", "CLOSED");

    private final ProductRepository products;
    private final CategoryRepository cats;
    private final InquiryRepository inquiries;
    private final StorageService storage;

    public AdminController(
            ProductRepository p,
            CategoryRepository c,
            InquiryRepository i,
            StorageService s) {
        products = p;
        cats = c;
        inquiries = i;
        storage = s;
    }

    public record CategoryResponse(
            Long id,
            String name,
            String description,
            Long parentId
    ) {}

    private CategoryResponse categoryResponse(Category c) {
        return new CategoryResponse(
                c.id,
                c.name,
                c.description,
                c.parent == null ? null : c.parent.id
        );
    }

    @GetMapping("/categories")
    public List<CategoryResponse> allCategories() {
        return cats.findAll()
                .stream()
                .map(this::categoryResponse)
                .toList();
    }

    @PostMapping("/categories")
    public CategoryResponse addCat(
            @Valid @RequestBody Dtos.CategoryReq r) {

        Category c = new Category();
        c.name = r.name().trim();
        c.description = r.description();

        if (r.parentId() != null) {
            Category parent = cats.findById(r.parentId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Parent category not found"
                    ));
            c.parent = parent;
        }

        return categoryResponse(cats.save(c));
    }

    @PutMapping("/categories/{id}")
    public CategoryResponse editCat(
            @PathVariable Long id,
            @Valid @RequestBody Dtos.CategoryReq r) {

        Category c = cats.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found"
                ));

        c.name = r.name().trim();
        c.description = r.description();

        if (r.parentId() == null) {
            c.parent = null;
        } else {
            if (id.equals(r.parentId())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Category cannot be its own parent"
                );
            }

            Category parent = cats.findById(r.parentId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Parent category not found"
                    ));

            Category current = parent;

            while (current != null) {
                if (id.equals(current.id)) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Invalid category hierarchy"
                    );
                }
                current = current.parent;
            }

            c.parent = parent;
        }

        return categoryResponse(cats.save(c));
    }

    @DeleteMapping("/categories/{id}")
    public Map<String, String> delCat(@PathVariable Long id) {

        Category c = cats.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Category not found"
                ));

        if (products.countByCategoryId(id) > 0) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category has products. Move or delete them first."
            );
        }

        if (!cats.findByParentId(id).isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Category has subcategories. Delete or move them first."
            );
        }

        cats.delete(c);

        return Map.of("message", "Category deleted successfully");
    }

    @PostMapping("/upload")
    public Map<String, String> upload(
            @RequestParam MultipartFile file,
            @RequestParam(defaultValue = "image") String type)
            throws IOException {

        return Map.of("url", storage.save(file, type));
    }

    private List<String> nz(List<String> list) {
        return list == null ? new ArrayList<>() : list;
    }

    private Product apply(Product p, Dtos.ProductReq r) {

        p.name = r.name();
        p.brand = r.brand();
        p.modelNumber = r.modelNumber();
        p.shortDescription = r.shortDescription();
        p.description = r.description();

        if (r.categoryId() == null) {
            p.category = null;
        } else {
            p.category = cats.findById(r.categoryId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.NOT_FOUND,
                            "Category not found"
                    ));
        }

        p.images = nz(r.images());
        p.features = nz(r.features());
        p.applications = nz(r.applications());
        p.benefits = nz(r.benefits());

        p.specs = r.specs() == null
                ? new LinkedHashMap<>()
                : new LinkedHashMap<>(r.specs());

        p.datasheetUrl = r.datasheetUrl() == null
                || r.datasheetUrl().isBlank()
                ? null
                : r.datasheetUrl();

        p.featured = r.featured();

        return products.save(p);
    }

    @PostMapping("/products")
    public Product addProduct(
            @Valid @RequestBody Dtos.ProductReq r) {
        return apply(new Product(), r);
    }

    @PutMapping("/products/{id}")
    public Product editProduct(
            @PathVariable Long id,
            @Valid @RequestBody Dtos.ProductReq r) {

        Product p = products.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Product not found"
                ));

        return apply(p, r);
    }

    @DeleteMapping("/products/{id}")
    public void delProduct(@PathVariable Long id) {

        if (!products.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Product not found"
            );
        }

        products.deleteById(id);
    }

    @GetMapping("/inquiries")
    public List<Inquiry> inquiries() {
        return inquiries.findAllByOrderByCreatedAtDesc();
    }

    @PatchMapping("/inquiries/{id}/status")
    public Inquiry status(
            @PathVariable Long id,
            @Valid @RequestBody Dtos.StatusReq r) {

        if (!STATUSES.contains(r.status())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid status"
            );
        }

        Inquiry q = inquiries.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Inquiry not found"
                ));

        q.status = r.status();

        return inquiries.save(q);
    }
}