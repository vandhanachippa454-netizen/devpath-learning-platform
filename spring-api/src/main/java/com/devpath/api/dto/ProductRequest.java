package com.devpath.api.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ProductRequest {

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100)
    private String name;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.0", inclusive = false)
    private Double price;

    @NotBlank(message = "Category is required")
    private String category;

    @Min(0)
    private Integer stock;

    @Size(max = 500)
    private String description;
}
