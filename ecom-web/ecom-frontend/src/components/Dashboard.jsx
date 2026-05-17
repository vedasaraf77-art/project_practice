// // import React from 'react';
// // import Slider from 'react-slick';
// // import 'slick-carousel/slick/slick.css';
// // import 'slick-carousel/slick/slick-theme.css';
// // import { Box, Typography, Card, CardMedia } from '@mui/material';

// // const images = [
// //   { title: 'Slide 1', image: 'https://images.unsplash.com/photo-1616986491129-3e37cb654c82?w=600&auto=format&fit=crop&q=60' },
// //   { title: 'Slide 2', image: 'https://images.unsplash.com/photo-1717585679395-bbe39b5fb6bc?w=600&auto=format&fit=crop&q=60' },
// //   { title: 'Slide 3', image: 'https://media.istockphoto.com/id/2184267209/photo/saris.webp?a=1&b=1&s=612x612&w=0&k=20&c=6C2GMxSO_VjYBkprewH47iaQJzZYOjRdXpGuurIYghM=' },
// //   { title: 'Slide 4', image: 'https://images.unsplash.com/photo-1602526432604-029a709e2964?w=600&auto=format&fit=crop&q=60' },
// //   { title: 'Slide 5', image: 'https://images.unsplash.com/photo-1589217156810-5c8da4270b09?w=600&auto=format&fit=crop&q=60' },
// // ];

// // const Dashboard = () => {
// //   const settings = {
// //     dots: true,
// //     infinite: true,
// //     speed: 500,
// //     autoplay: true,
// //     slidesToShow: 4, // Show 4 cards
// //     slidesToScroll: 1,
// //     responsive: [
// //       {
// //         breakpoint: 1200,
// //         settings: { slidesToShow: 3 },
// //       },
// //       {
// //         breakpoint: 900,
// //         settings: { slidesToShow: 2 },
// //       },
// //       {
// //         breakpoint: 600,
// //         settings: { slidesToShow: 1 },
// //       },
// //     ],
// //   };

// //   return (
// //     <Box sx={{ width: '90%', margin: 'auto', mt: 5 }}>
// //       <Slider {...settings}>
// //         {images.map((item, index) => (
// //           <Card key={index} sx={{ mx: 1, borderRadius: 3 }}>
// //             <CardMedia
// //               component="img"
// //               height="200"
// //               image={item.image}
// //               alt={item.title}
// //             />
// //             <Typography variant="subtitle1" align="center" sx={{ p: 1 }}>
// //               {item.title}
// //             </Typography>
// //           </Card>
// //         ))}
// //       </Slider>
// //     </Box>
// //   );
// // };

// // export default Dashboard;

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Box,
  Typography,
  Card,
  CardMedia,
  Grid,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const sliderImages = [
  {
    title: "Slide 1",
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNob3BwaW5nJTIwY2xvdGhlc3xlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Slide 2",
    image:
      "https://media.istockphoto.com/id/955641488/photo/clothes-shop-costume-dress-fashion-store-style-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=bCfL1dwnhyDKOVYKhxF0E5I-R9x0Dr-mcncgqwjSliw=",
  },
  {
    title: "Slide 3",
    image:
      "https://images.unsplash.com/photo-1626477357166-ed26f0e3f1cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const categoryCards = [
  {
    title: "Sarees",
    image:
      "https://media.istockphoto.com/id/2072340536/photo/handmade-indian-sari-saree-with-golden-details-woman-wear-on-festival-ceremony-and-weddings.jpg?s=1024x1024&w=is&k=20&c=11xVAhXw_S409PoajDmkXQFvyriDvgFfHm45Y41ehjo=",
  },
  {
    title: "Dresses",
    image:
      "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?_gl=1*1b0tt07*_ga*MjAxMDYxMjM3MC4xNzUyNzMyODgw*_ga_8JE65Q40S6*czE3NTI3MzI4ODAkbzEkZzEkdDE3NTI3MzMxMzAkajQzJGwwJGgw",
  },
  {
    title: "Kurtis",
    image:
      "https://images.pexels.com/photos/20702674/pexels-photo-20702674.jpeg?_gl=1*18u2vpa*_ga*MjAxMDYxMjM3MC4xNzUyNzMyODgw*_ga_8JE65Q40S6*czE3NTI3MzI4ODAkbzEkZzEkdDE3NTI3MzMyMjMkajM3JGwwJGgw",
  },
  {
    title: "Lehengas",
    image:
      "https://images.pexels.com/photos/27155546/pexels-photo-27155546.jpeg?_gl=1*d5khcr*_ga*MjAxMDYxMjM3MC4xNzUyNzMyODgw*_ga_8JE65Q40S6*czE3NTI3MzI4ODAkbzEkZzEkdDE3NTI3MzMyOTEkajYwJGwwJGgw",
  },
];

const Dashboard = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const navigate = useNavigate();

  const handleClick = (category) => navigate(`/category/${category}`);

  return (
    <Box sx={{ width: "90%", margin: "auto", mt: 5 }}>
      {/* Top Carousel */}
      <Slider {...settings}>
        {sliderImages.map((item, index) => (
          <Card key={index} sx={{ borderRadius: 3 }}>
            <CardMedia
              component="img"
              height="300"
              image={item.image}
              alt={item.title}
            />
          </Card>
        ))}
      </Slider>

      {/* Category Cards */}
      <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
        Shop by Category
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {categoryCards.map((item, index) => (
          <Grid item key={index}>
            <Card
              sx={{ width: 250, height: 300, cursor: "pointer" }}
              onClick={() => handleClick(item.title.toLowerCase())}
            >
              <CardMedia
                component="img"
                image={item.image}
                sx={{ height: 180 }}
              />
              <CardContent>
                <Typography align="center" variant="h6">
                  {item.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
