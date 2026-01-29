import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  CircularProgress,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { getProducts, getCategories } from '../redux/slices/productSlice';

function HomePage() {
  const dispatch = useDispatch();
  const { products, categories, isLoading } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(getProducts({ page: 0, size: 8 }));
    dispatch(getCategories());
  }, [dispatch]);

  return (
    <div>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundColor: 'primary.main',
          color: 'white',
          py: 8,
          mb: 6,
          textAlign: 'center',
          borderRadius: 2,
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to Textile Store
        </Typography>
        <Typography variant="h5" component="p" gutterBottom>
          Discover Premium Fabrics and Garments
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/products"
          sx={{ mt: 2 }}
        >
          Shop Now
        </Button>
      </Box>

      {/* Categories Section */}
      <Typography variant="h4" component="h2" gutterBottom>
        Categories
      </Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {categories.map((category) => (
          <Grid item xs={12} sm={6} md={3} key={category.id}>
            <Card
              component={Link}
              to={`/category/${category.id}`}
              sx={{
                textDecoration: 'none',
                height: '100%',
                '&:hover': { boxShadow: 6 },
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={category.imageUrl || 'https://via.placeholder.com/300x140'}
                alt={category.name}
              />
              <CardContent>
                <Typography variant="h6" component="div">
                  {category.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Featured Products Section */}
      <Typography variant="h4" component="h2" gutterBottom>
        Featured Products
      </Typography>
      {isLoading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product.id}>
              <Card
                component={Link}
                to={`/products/${product.id}`}
                sx={{
                  textDecoration: 'none',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  '&:hover': { boxShadow: 6 },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={
                    product.images && product.images.length > 0
                      ? product.images[0].imageUrl
                      : 'https://via.placeholder.com/300x200'
                  }
                  alt={product.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="div" noWrap>
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {product.material}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                    ₹{product.basePrice}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Box textAlign="center" mt={4}>
        <Button
          variant="outlined"
          color="primary"
          size="large"
          component={Link}
          to="/products"
        >
          View All Products
        </Button>
      </Box>
    </div>
  );
}

export default HomePage;