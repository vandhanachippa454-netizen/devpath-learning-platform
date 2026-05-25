package com.devpath.api.service;

import com.devpath.api.dto.ProductRequest;
import com.devpath.api.model.Product;
import com.devpath.api.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductService {

    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public List<Product> findAll() {
        return productRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    public Product create(ProductRequest request) {
        Product product = Product.builder()
            .name(request.getName())
            .price(request.getPrice())
            .category(request.getCategory())
            .stock(request.getStock() != null ? request.getStock() : 0)
            .description(request.getDescription())
            .build();
        return productRepository.save(product);
    }

    public Optional<Product> update(Long id, ProductRequest request) {
        return productRepository.findById(id).map(existing -> {
            existing.setName(request.getName());
            existing.setPrice(request.getPrice());
            existing.setCategory(request.getCategory());
            existing.setStock(request.getStock() != null ? request.getStock() : existing.getStock());
            existing.setDescription(request.getDescription());
            return productRepository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return true;
        }
        return false;
    }

    @Transactional(readOnly = true)
    public List<Product> search(String name, String category, Double minPrice, Double maxPrice) {
        return productRepository.search(name, category, minPrice, maxPrice);
    }

    @Transactional(readOnly = true)
    public List<String> findAllCategories() {
        return productRepository.findAllCategories();
    }
}
