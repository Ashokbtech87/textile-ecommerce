import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useLocation } from 'react-router-dom';
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Pagination,
  Box,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { getProducts, getProductsByCategory, searchProducts } from '../redux/slices/productSlice';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function ProductListingPage() {
  const { categoryId } = useParams();
  const query = useQuery();
  const searchQuery = query.get('search');
  const dispatch = useDispatch();
  const { products, isLoading, totalPages, currentPage } = useSelector(
    (state) => state.products
  );
  const [page, setPage] = useState(0);
  const [sortBy, setSortBy] = useState('id');

  useEffect(() => {
    const params = { page, size: 12, sortBy };
    
    if (searchQuery) {
      dispatch(searchProducts({ ...params, keyword: searchQuery }));
    } else if (categoryId) {
      dispatch(getProductsByCategory({ categoryId, ...params }));
    } else {
      dispatch(getProducts(params));
    }
  }, [dispatch, categoryId, searchQuery, page, sortBy]);

  const handlePageChange = (event, value) => {
    setPage(value - 1);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  return (
    <div>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4" component="h1">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : categoryId
            ? 'Category Products'
            : 'All Products'}
        </Typography>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Sort By</InputLabel>
          <Select value={sortBy} label="Sort By" onChange={handleSortChange}>
            <MenuItem value="id">Newest</MenuItem>
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="basePrice">Price</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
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
                    height="250"
                    image={
                      product.images && product.images.length > 0
                        ? product.images[0].imageUrl
                        : 'https://via.placeholder.com/300x250'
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
                    <Box mt={1}>
                      {product.discountPrice ? (
                        <>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ textDecoration: 'line-through' }}
                          >
                            ₹{product.basePrice}
                          </Typography>
                          <Typography variant="h6" color="error">
                            ₹{product.discountPrice}
                          </Typography>
                        </>
                      ) : (
                        <Typography variant="h6" color="primary">
                          ₹{product.basePrice}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={4}>
              <Pagination
                count={totalPages}
                page={currentPage + 1}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </div>
  );
}

export default ProductListingPage;