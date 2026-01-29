package com.textile.ecommerce.controller;

import com.textile.ecommerce.dto.request.CreateOrderRequest;
import com.textile.ecommerce.dto.response.OrderResponse;
import com.textile.ecommerce.entity.Order;
import com.textile.ecommerce.entity.User;
import com.textile.ecommerce.repository.OrderRepository;
import com.textile.ecommerce.repository.UserRepository;
import com.textile.ecommerce.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<Page<OrderResponse>> getUserOrders(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<Order> orders = orderRepository.findByUserIdOrderByCreatedAtDesc(userPrincipal.getId(), pageable);
        
        Page<OrderResponse> response = orders.map(this::mapToOrderResponse);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        
        return orderRepository.findById(id)
                .filter(order -> order.getUser().getId().equals(userPrincipal.getId()))
                .map(order -> ResponseEntity.ok(mapToOrderResponse(order)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createOrder(
            @RequestBody CreateOrderRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        // Implementation will be added with OrderService
        return ResponseEntity.ok().build();
    }

    private OrderResponse mapToOrderResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .orderNumber(order.getOrderNumber())
                .status(order.getStatus().name())
                .paymentMethod(order.getPaymentMethod().name())
                .paymentStatus(order.getPaymentStatus().name())
                .totalAmount(order.getTotalAmount())
                .discountAmount(order.getDiscountAmount())
                .shippingAmount(order.getShippingAmount())
                .finalAmount(order.getFinalAmount())
                .createdAt(order.getCreatedAt())
                .address(order.getAddress() != null ? 
                        com.textile.ecommerce.dto.response.AddressResponse.builder()
                                .id(order.getAddress().getId())
                                .type(order.getAddress().getType().name())
                                .fullName(order.getAddress().getFullName())
                                .phone(order.getAddress().getPhone())
                                .addressLine1(order.getAddress().getAddressLine1())
                                .addressLine2(order.getAddress().getAddressLine2())
                                .city(order.getAddress().getCity())
                                .state(order.getAddress().getState())
                                .pincode(order.getAddress().getPincode())
                                .isDefault(order.getAddress().getIsDefault())
                                .build() : null)
                .items(order.getItems().stream()
                        .map(item -> com.textile.ecommerce.dto.response.OrderItemResponse.builder()
                                .id(item.getId())
                                .productName(item.getProductName())
                                .quantity(item.getQuantity())
                                .unitPrice(item.getUnitPrice())
                                .totalPrice(item.getTotalPrice())
                                .size(item.getVariant() != null ? item.getVariant().getSize() : null)
                                .color(item.getVariant() != null ? item.getVariant().getColor() : null)
                                .build())
                        .collect(Collectors.toList()))
                .build();
    }
}