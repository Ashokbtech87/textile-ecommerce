package com.textile.ecommerce.controller;

import com.textile.ecommerce.dto.request.PaymentVerifyRequest;
import com.textile.ecommerce.dto.response.MessageResponse;
import com.textile.ecommerce.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> request) {
        try {
            java.math.BigDecimal amount = new java.math.BigDecimal(request.get("amount").toString());
            String receipt = request.get("receipt").toString();
            
            String razorpayOrderId = paymentService.createRazorpayOrder(amount, receipt);
            
            Map<String, String> response = new HashMap<>();
            response.put("orderId", razorpayOrderId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error creating payment order: " + e.getMessage()));
        }
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@RequestBody PaymentVerifyRequest request) {
        boolean isValid = paymentService.verifyPayment(
                request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature()
        );

        if (isValid) {
            return ResponseEntity.ok(new MessageResponse("Payment verified successfully"));
        } else {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Payment verification failed"));
        }
    }
}