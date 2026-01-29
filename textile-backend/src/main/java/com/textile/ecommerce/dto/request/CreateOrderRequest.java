package com.textile.ecommerce.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class CreateOrderRequest {
    
    @NotNull(message = "Address ID is required")
    private Long addressId;
    
    @NotNull(message = "Payment method is required")
    private String paymentMethod;
    
    private List<OrderItemRequest> items;
    
    @Data
    public static class OrderItemRequest {
        private Long productId;
        private Long variantId;
        private Integer quantity;
    }
}