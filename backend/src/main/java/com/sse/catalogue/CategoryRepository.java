package com.sse.catalogue;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CategoryRepository
        extends JpaRepository<Category, Long> {

    List<Category> findByParentIsNull();

    List<Category> findByParentId(Long parentId);

    List<Category> findByNameContainingIgnoreCase(String name);

    boolean existsByName(String name);
}