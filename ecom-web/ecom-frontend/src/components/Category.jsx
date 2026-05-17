// import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
// import {
//   Box,
//   Typography,
//   Card,
//   CardMedia,
//   CardContent,
//   CardActions,
//   Button,
//   IconButton,
//   Grid,
// } from '@mui/material';
// import AddIcon from '@mui/icons-material/Add';
// import RemoveIcon from '@mui/icons-material/Remove';

// const allProducts = [
//   {
//     id: 1,
//     category: 'sarees',
//     name: 'Red Silk Saree',
//     description: 'Elegant red silk saree with golden border.',
//     price: 2499,
//     image: 'https://via.placeholder.com/200x150?text=Saree',
//   },
//   {
//     id: 2,
//     category: 'kurtis',
//     name: 'Floral Kurti',
//     description: 'Cotton kurti with floral prints.',
//     price: 899,
//     image: 'https://via.placeholder.com/200x150?text=Kurti',
//   },
//   {
//     id: 3,
//     category: 'dresses',
//     name: 'Evening Gown',
//     description: 'Long evening gown perfect for parties.',
//     price: 3299,
//     image: 'https://via.placeholder.com/200x150?text=Gown',
//   },
//   {
//     id: 4,
//     category: 'lehengas',
//     name: 'Bridal Lehenga',
//     description: 'Heavy embroidery bridal lehenga.',
//     price: 7999,
//     image: 'https://via.placeholder.com/200x150?text=Lehenga',
//   },
//   {
//     id: 5,
//     category: 'sarees',
//     name: 'Blue Georgette Saree',
//     description: 'Lightweight saree with shimmer.',
//     price: 1799,
//     image: 'https://via.placeholder.com/200x150?text=Blue+Saree',
//   },
// ];

// const Category = () => {
//   const { categoryName } = useParams();

//   const filteredProducts = allProducts.filter(
//     (item) => item.category === categoryName
//   );

//   return (
//     <Box sx={{ p: 4 }}>
//       <Typography variant="h4" gutterBottom>
//         {categoryName.toUpperCase()}
//       </Typography>
//       <Grid container spacing={3}>
//         {filteredProducts.map((product) => (
//           <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
//             <ProductCard product={product} />
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// // 🔧 Reusable Card Component
// const ProductCard = ({ product }) => {
//   const [quantity, setQuantity] = useState(1);

//   const increaseQty = () => setQuantity((q) => q + 1);
//   const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

//   return (
//     <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//       <CardMedia
//         component="img"
//         image={product.image}
//         alt={product.name}
//         sx={{ height: 150, objectFit: 'cover' }}
//       />
//       <CardContent>
//         <Typography variant="h6">{product.name}</Typography>
//         <Typography variant="body2" color="text.secondary">
//           {product.description}
//         </Typography>
//         <Typography variant="subtitle1" sx={{ mt: 1 }}>
//           ₹{product.price}
//         </Typography>
//       </CardContent>
//       <CardActions sx={{ justifyContent: 'space-between', mt: 'auto' }}>
//         <Box>
//           <IconButton onClick={decreaseQty}>
//             <RemoveIcon fontSize="small" />
//           </IconButton>
//           <Typography variant="body1" component="span">
//             {quantity}
//           </Typography>
//           <IconButton onClick={increaseQty}>
//             <AddIcon fontSize="small" />
//           </IconButton>
//         </Box>
//         <Box>
//           <Button size="small" variant="outlined" sx={{ mr: 1 }}>
//             Add to Cart
//           </Button>
//           <Button size="small" variant="contained">
//             Buy Now
//           </Button>
//         </Box>
//       </CardActions>
//     </Card>
//   );
// };

// export default Category;


import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Grid,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import axios from "axios";

const Category = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products?category=${categoryName}`
        );
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryName]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        {categoryName.toUpperCase()}
      </Typography>
      <Grid container spacing={3}>
        {products.length > 0 ? (
          products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id}>
              <ProductCard product={product} />
            </Grid>
          ))
        ) : (
          <Typography variant="h6" sx={{ mt: 2 }}>
            No products found in this category.
          </Typography>
        )}
      </Grid>
    </Box>
  );
};

// 🔧 Reusable Card Component
const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardMedia
        component="img"
        image={
          product.image
            ? `http://localhost:5000/uploads/${product.image}`
            : "https://via.placeholder.com/200x150?text=No+Image"
        }
        alt={product.name}
        sx={{ height: 150, objectFit: "cover" }}
      />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {product.description}
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 1 }}>
          ₹{product.price}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between", mt: "auto" }}>
        <Box>
          <IconButton onClick={decreaseQty}>
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography variant="body1" component="span">
            {quantity}
          </Typography>
          <IconButton onClick={increaseQty}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
        <Box>
          <Button size="small" variant="outlined" sx={{ mr: 1 }}>
            Add to Cart
          </Button>
          <Button size="small" variant="contained">
            Buy Now
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
};

export default Category;

