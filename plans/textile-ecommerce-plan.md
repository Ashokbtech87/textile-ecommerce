# Textile E-Commerce Website - Project Plan

## Executive Summary
A full-stack e-commerce platform for a textile business selling fabrics and garments to end users/customers.

---

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17+
- **Database**: MySQL 8.x
- **ORM**: Spring Data JPA (Hibernate)
- **Security**: Spring Security with JWT
- **Build Tool**: Maven
- **Payment Gateway**: Razorpay Integration

### Frontend
- **Framework**: React.js 18+
- **Language**: JavaScript/TypeScript
- **State Management**: Redux Toolkit or Context API
- **UI Library**: Material-UI (MUI) or Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6

### Infrastructure
- **Version Control**: Git
- **API Documentation**: OpenAPI/Swagger
- **File Storage**: Local (can be extended to AWS S3)

---

## System Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend - React.js"]
        A[Customer Web App]
        B[Admin Dashboard]
    end
    
    subgraph Backend["Backend - Spring Boot"]
        C[REST API Controllers]
        D[Service Layer]
        E[Repository Layer]
        F[Spring Security + JWT]
    end
    
    subgraph External["External Services"]
        G[Razorpay Payment Gateway]
        H[Email Service - SMTP]
    end
    
    subgraph Database["Database - MySQL"]
        I[(User Data)]
        J[(Product Catalog)]
        K[(Orders & Payments)]
    end
    
    A --> C
    B --> C
    C --> D
    D --> E
    E --> I
    E --> J
    E --> K
    D --> F
    D --> G
    D --> H
```

---

## Core Features

### Customer-Facing Features
1. **User Authentication**
   - Registration/Login with email
   - JWT-based authentication
   - Password reset functionality
   - Profile management

2. **Product Catalog**
   - Browse products by category (Fabrics, Garments)
   - Advanced filtering (price, material, color, size)
   - Product search with autocomplete
   - Product details with multiple images
   - Product reviews and ratings

3. **Shopping Cart**
   - Add/remove items
   - Update quantities
   - Save for later
   - Cart persistence

4. **Wishlist**
   - Save favorite products
   - Move to cart
   - Share wishlist

5. **Checkout Process**
   - Multiple shipping addresses
   - Order summary
   - Razorpay payment integration
   - Cash on Delivery option
   - Order confirmation with email

6. **Order Management**
   - Order history
   - Order tracking
   - Cancel/Return orders
   - Download invoices

7. **Additional Features**
   - Responsive design (Mobile-friendly)
   - Contact/Customer support
   - Newsletter subscription

### Admin Features
1. **Dashboard**
   - Sales analytics
   - Order statistics
   - Revenue charts

2. **Product Management**
   - CRUD operations for products
   - Bulk upload
   - Inventory management
   - Category management

3. **Order Management**
   - View all orders
   - Update order status
   - Process refunds

4. **User Management**
   - View customer list
   - Manage user roles

5. **Content Management**
   - Manage banners/sliders
   - Update website content

---

## Database Schema

### Core Entities

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ ADDRESS : has
    USER ||--o{ WISHLIST : has
    USER ||--o{ REVIEW : writes
    USER ||--o{ CART : owns
    
    PRODUCT ||--o{ ORDER_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : contains
    PRODUCT ||--o{ WISHLIST : in
    PRODUCT ||--o{ REVIEW : has
    PRODUCT }o--|| CATEGORY : belongs_to
    PRODUCT ||--o{ PRODUCT_IMAGE : has
    PRODUCT ||--o{ PRODUCT_VARIANT : has
    
    ORDER ||--|{ ORDER_ITEM : contains
    ORDER ||--|| PAYMENT : has
    ORDER ||--|| ADDRESS : ships_to
    
    CART ||--|{ CART_ITEM : contains
```

### Table Definitions

#### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | Auto-increment |
| email | VARCHAR(255) | Unique, not null |
| password | VARCHAR(255) | Encrypted |
| first_name | VARCHAR(100) | |
| last_name | VARCHAR(100) | |
| phone | VARCHAR(20) | |
| role | ENUM | CUSTOMER, ADMIN |
| is_active | BOOLEAN | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### Categories Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | Auto-increment |
| name | VARCHAR(100) | Not null |
| description | TEXT | |
| image_url | VARCHAR(500) | |
| parent_id | BIGINT FK | Self-referencing for subcategories |
| is_active | BOOLEAN | |

#### Products Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | Auto-increment |
| name | VARCHAR(255) | Not null |
| description | TEXT | |
| sku | VARCHAR(100) | Unique |
| category_id | BIGINT FK | |
| base_price | DECIMAL(10,2) | |
| discount_price | DECIMAL(10,2) | |
| material | VARCHAR(100) | Cotton, Silk, etc. |
| care_instructions | TEXT | |
| stock_quantity | INT | |
| is_active | BOOLEAN | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### Product Variants Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| product_id | BIGINT FK | |
| size | VARCHAR(20) | S, M, L, XL, etc. |
| color | VARCHAR(50) | |
| color_code | VARCHAR(10) | Hex code |
| additional_price | DECIMAL(10,2) | |
| stock_quantity | INT | |

#### Product Images Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| product_id | BIGINT FK | |
| image_url | VARCHAR(500) | |
| is_primary | BOOLEAN | Main display image |
| sort_order | INT | |

#### Addresses Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| user_id | BIGINT FK | |
| type | ENUM | HOME, WORK, OTHER |
| full_name | VARCHAR(200) | |
| phone | VARCHAR(20) | |
| address_line1 | VARCHAR(255) | |
| address_line2 | VARCHAR(255) | |
| city | VARCHAR(100) | |
| state | VARCHAR(100) | |
| pincode | VARCHAR(20) | |
| is_default | BOOLEAN | |

#### Cart Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| user_id | BIGINT FK | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### Cart Items Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| cart_id | BIGINT FK | |
| product_id | BIGINT FK | |
| variant_id | BIGINT FK | Nullable |
| quantity | INT | |
| price_at_time | DECIMAL(10,2) | |

#### Orders Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| order_number | VARCHAR(50) | Unique |
| user_id | BIGINT FK | |
| address_id | BIGINT FK | |
| status | ENUM | PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED |
| total_amount | DECIMAL(10,2) | |
| discount_amount | DECIMAL(10,2) | |
| shipping_amount | DECIMAL(10,2) | |
| final_amount | DECIMAL(10,2) | |
| payment_method | ENUM | RAZORPAY, COD |
| payment_status | ENUM | PENDING, PAID, FAILED, REFUNDED |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

#### Order Items Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| order_id | BIGINT FK | |
| product_id | BIGINT FK | |
| variant_id | BIGINT FK | |
| product_name | VARCHAR(255) | Snapshot |
| quantity | INT | |
| unit_price | DECIMAL(10,2) | |
| total_price | DECIMAL(10,2) | |

#### Payments Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| order_id | BIGINT FK | |
| razorpay_order_id | VARCHAR(100) | |
| razorpay_payment_id | VARCHAR(100) | |
| razorpay_signature | VARCHAR(255) | |
| amount | DECIMAL(10,2) | |
| status | ENUM | |
| created_at | TIMESTAMP | |

#### Reviews Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| product_id | BIGINT FK | |
| user_id | BIGINT FK | |
| rating | INT | 1-5 |
| comment | TEXT | |
| is_approved | BOOLEAN | |
| created_at | TIMESTAMP | |

#### Wishlist Table
| Column | Type | Description |
|--------|------|-------------|
| id | BIGINT PK | |
| user_id | BIGINT FK | |
| product_id | BIGINT FK | |
| created_at | TIMESTAMP | |

---

## Project Structure

### Backend (Spring Boot)
```
textile-backend/
├── src/
│   ├── main/
│   │   ├── java/com/textile/ecommerce/
│   │   │   ├── config/
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── JwtConfig.java
│   │   │   │   ├── RazorpayConfig.java
│   │   │   │   └── WebConfig.java
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── UserController.java
│   │   │   │   ├── ProductController.java
│   │   │   │   ├── CategoryController.java
│   │   │   │   ├── CartController.java
│   │   │   │   ├── OrderController.java
│   │   │   │   ├── PaymentController.java
│   │   │   │   ├── ReviewController.java
│   │   │   │   └── WishlistController.java
│   │   │   ├── dto/
│   │   │   │   ├── request/
│   │   │   │   └── response/
│   │   │   ├── entity/
│   │   │   ├── repository/
│   │   │   ├── service/
│   │   │   │   ├── impl/
│   │   │   ├── security/
│   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   └── UserDetailsServiceImpl.java
│   │   │   ├── exception/
│   │   │   └── EcommerceApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── application-dev.properties
│   │       └── db/migration/
│   └── test/
└── pom.xml
```

### Frontend (React)
```
textile-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorBoundary.jsx
│   │   ├── product/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductList.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── ProductFilter.jsx
│   │   │   └── ProductImageGallery.jsx
│   │   ├── cart/
│   │   │   ├── CartItem.jsx
│   │   │   └── CartSummary.jsx
│   │   ├── checkout/
│   │   │   ├── AddressForm.jsx
│   │   │   ├── PaymentForm.jsx
│   │   │   └── OrderSummary.jsx
│   │   └── user/
│   │       ├── LoginForm.jsx
│   │       ├── RegisterForm.jsx
│   │       └── ProfileForm.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProductListingPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── OrderSuccessPage.jsx
│   │   ├── OrderHistoryPage.jsx
│   │   ├── WishlistPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── ProfilePage.jsx
│   │   └── NotFoundPage.jsx
│   ├── hooks/
│   ├── context/
│   ├── redux/
│   │   ├── store.js
│   │   └── slices/
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── cartService.js
│   │   ├── orderService.js
│   │   └── paymentService.js
│   ├── utils/
│   ├── styles/
│   ├── App.jsx
│   └── index.js
├── package.json
└── tailwind.config.js
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | User registration |
| POST | /api/auth/login | User login |
| POST | /api/auth/logout | User logout |
| POST | /api/auth/forgot-password | Password reset request |
| POST | /api/auth/reset-password | Reset password |
| GET | /api/auth/me | Get current user |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | List all products (with filters) |
| GET | /api/products/{id} | Get product details |
| GET | /api/products/search | Search products |
| GET | /api/products/category/{categoryId} | Get by category |
| POST | /api/products | Create product (Admin) |
| PUT | /api/products/{id} | Update product (Admin) |
| DELETE | /api/products/{id} | Delete product (Admin) |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/categories | List all categories |
| GET | /api/categories/{id} | Get category details |
| POST | /api/categories | Create category (Admin) |
| PUT | /api/categories/{id} | Update category (Admin) |
| DELETE | /api/categories/{id} | Delete category (Admin) |

### Cart
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/cart | Get user's cart |
| POST | /api/cart/items | Add item to cart |
| PUT | /api/cart/items/{itemId} | Update cart item |
| DELETE | /api/cart/items/{itemId} | Remove from cart |
| DELETE | /api/cart | Clear cart |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/orders | Get user's orders |
| GET | /api/orders/{id} | Get order details |
| POST | /api/orders | Create order |
| PUT | /api/orders/{id}/cancel | Cancel order |
| GET | /api/admin/orders | Get all orders (Admin) |
| PUT | /api/admin/orders/{id}/status | Update order status (Admin) |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/payments/create-order | Create Razorpay order |
| POST | /api/payments/verify | Verify payment |
| POST | /api/payments/cod | Cash on delivery |

### Wishlist
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/wishlist | Get wishlist |
| POST | /api/wishlist | Add to wishlist |
| DELETE | /api/wishlist/{productId} | Remove from wishlist |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products/{id}/reviews | Get product reviews |
| POST | /api/products/{id}/reviews | Add review |
| PUT | /api/reviews/{id} | Update review |
| DELETE | /api/reviews/{id} | Delete review |

---

## Implementation Phases

### Phase 1: Project Setup & Foundation
- [ ] Initialize Spring Boot project with dependencies
- [ ] Initialize React project
- [ ] Setup database and connection
- [ ] Configure CORS and basic security
- [ ] Setup folder structure

### Phase 2: Authentication & User Management
- [ ] Implement JWT authentication (Backend)
- [ ] Create login/register pages (Frontend)
- [ ] User profile management
- [ ] Protected routes

### Phase 3: Product Catalog
- [ ] Category management APIs
- [ ] Product CRUD APIs
- [ ] Product listing with filters
- [ ] Product detail page
- [ ] Image upload functionality

### Phase 4: Shopping Cart
- [ ] Cart APIs
- [ ] Cart page UI
- [ ] Add to cart functionality
- [ ] Cart persistence

### Phase 5: Checkout & Payments
- [ ] Address management
- [ ] Order creation
- [ ] Razorpay integration
- [ ] Order confirmation
- [ ] COD option

### Phase 6: Order Management
- [ ] Order history
- [ ] Order tracking
- [ ] Order cancellation
- [ ] Admin order management

### Phase 7: Additional Features
- [ ] Wishlist
- [ ] Reviews and ratings
- [ ] Search functionality
- [ ] Responsive design polish

### Phase 8: Admin Dashboard
- [ ] Admin authentication
- [ ] Product management
- [ ] Order management
- [ ] Analytics dashboard

---

## Security Considerations
- JWT token-based authentication
- Password encryption (BCrypt)
- Input validation and sanitization
- SQL injection prevention (JPA/Hibernate)
- XSS protection
- CSRF protection for state-changing operations
- HTTPS enforcement
- Rate limiting on APIs
- Secure payment handling (Razorpay)

---

## Next Steps
1. Review and approve this plan
2. Switch to Code mode to begin implementation
3. Start with Phase 1: Project Setup
