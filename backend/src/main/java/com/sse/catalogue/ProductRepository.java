package com.sse.catalogue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
public interface ProductRepository extends JpaRepository<Product, Long> {
  @Query("select p from Product p left join p.category c where (:category is null or c.id = :category) and (lower(p.name) like lower(concat('%', :q, '%')) or lower(p.modelNumber) like lower(concat('%', :q, '%')) or lower(coalesce(p.brand,'')) like lower(concat('%', :q, '%'))) order by p.id desc")
  List<Product> search(@Param("category") Long category, @Param("q") String q);
  List<Product> findByFeaturedTrueOrderByIdDesc();
  long countByCategoryId(Long id);
}
