import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  Typography,
  Grid,
  Box,
  Button,
  Card,
  CardMedia,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Divider,
} from '@mui/material';
import { AddShoppingCart, Favorite } from '@mui/icons-material';
import { toast } from 'react-toastify';
import { getProduct } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';

function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, isLoading } = useSelector((state) => state.products);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    dispatch(getProduct(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem = {
      productId: product.id,
      variantId: selectedVariant?.id || null,
      name: product.name,
      price: selectedVariant
        ? product.basePrice + selectedVariant.additionalPrice
        : product.basePrice,
      quantity: quantity,
      image: product.images?.[0]?.imageUrl,
      size: selectedVariant?.size,
      color: selectedVariant?.color,
    };

    dispatch(addToCart(cartItem));
    toast.success('Added to cart!');
  };

  const getPrice = () => {
    if (!product) return 0;
    if (selectedVariant && selectedVariant.additionalPrice) {
      return product.basePrice + selectedVariant.additionalPrice;
    }
    return product.discountPrice || product.basePrice;
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" py={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Typography variant="h6" textAlign="center">
        Product not found
      </Typography>
    );
  }

  return (
    <Grid container spacing={4}>
      {/* Image Gallery */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardMedia
            component="img"
            height="500"
            image={
              product.images && product.images.length > 0
                ? product.images[selectedImage]?.imageUrl
                : 'https://via.placeholder.com/500'
            }
            alt={product.name}
            sx={{ objectFit: 'cover' }}
          />
        </Card>
        {product.images && product.images.length > 1 && (
          <Box display="flex" gap={1} mt={2}>
            {product.images.map((image, index) => (
              <Card
                key={index}
                sx={{
                  width: 80,
                  cursor: 'pointer',
                  border: selectedImage === index ? '2px solid #1976d2' : 'none',
                }}
                onClick={() => setSelectedImage(index)}
              >
                <CardMedia
                  component="img"
                  height="80"
                  image={image.imageUrl}
                  alt={`${product.name} ${index + 1}`}
                />
              </Card>
            ))}
          </Box>
        )}
      </Grid>

      {/* Product Info */}
      <Grid item xs={12} md={6}>
        <Typography variant="h4" component="h1" gutterBottom>
          {product.name}
        </Typography>

        <Box mb={2}>
          {product.discountPrice ? (
            <>
              <Typography
                variant="h5"
                component="span"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', mr: 2 }}
              >
                ₹{product.basePrice}
              </Typography>
              <Typography variant="h4" component="span" color="error">
                ₹{getPrice()}
              </Typography>
            </>
          ) : (
            <Typography variant="h4" component="span" color="primary">
              ₹{getPrice()}
            </Typography>
          )}
        </Box>

        <Typography variant="body1" color="text.secondary" paragraph>
          {product.description}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Variant</InputLabel>
            <Select
              value={selectedVariant?.id || ''}
              label="Select Variant"
              onChange={(e) => {
                const variant = product.variants.find(
                  (v) => v.id === e.target.value
                );
                setSelectedVariant(variant);
              }}
            >
              {product.variants.map((variant) => (
                <MenuItem key={variant.id} value={variant.id}>
                  {variant.size} - {variant.color}
                  {variant.additionalPrice > 0 &&
                    ` (+₹${variant.additionalPrice})`}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {/* Quantity */}
        <TextField
          type="number"
          label="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
          inputProps={{ min: 1 }}
          sx={{ width: 100, mb: 2 }}
        />

        {/* Material & Care */}
        <Box mb={2}>
          <Typography variant="subtitle2" color="text.secondary">
            Material: {product.material}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary">
            SKU: {product.sku}
          </Typography>
        </Box>

        {/* Action Buttons */}
        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<AddShoppingCart />}
            onClick={handleAddToCart}
            fullWidth
          >
            Add to Cart
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            size="large"
            startIcon={<Favorite />}
          >
            Wishlist
          </Button>
        </Box>

        {/* Care Instructions */}
        {product.careInstructions && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Care Instructions
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {product.careInstructions}
            </Typography>
          </>
        )}
      </Grid>
    </Grid>
  );
}

export default ProductDetailPage;