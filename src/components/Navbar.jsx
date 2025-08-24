import { Phone, ShoppingBag, Tablet } from '@mui/icons-material'
import { Badge, Box, Button, IconButton, InputBase, Stack, Typography } from '@mui/material'
import {  Divider } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import RedeemIcon from '@mui/icons-material/Redeem';
import React from 'react'

import Carousel from "react-material-ui-carousel";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  useTheme,
  useMediaQuery
} from "@mui/material";




const products = [
  {
    id: 1,
    name: "iPhone Bluetooth Headset",
    image: "https://cdn11.bigcommerce.com/s-e14a6/images/stencil/320w/products/27/298/9__62097.1513138800.jpg?c=2",
    price: 79.99,
    oldPrice: 99.0,
    rating: 4,
  },
  {
    id: 2,
    name: "Anywhere Speakers",
    image: "https://cdn11.bigcommerce.com/s-e14a6/images/stencil/320w/products/22/300/7__74486.1513139409.jpg?c=2",
    price: 119.99,
    oldPrice: 129.95,
    rating: 4,
  },
    {
    id: 3,
    name: "iPhone Bluetooth Headset",
    image: "https://cdn11.bigcommerce.com/s-e14a6/images/stencil/320w/products/27/298/9__62097.1513138800.jpg?c=2",
    price: 79.99,
    oldPrice: 99.0,
    rating: 4,
  },
    {
    id: 4,
    name: "Anywhere Speakers",
    image: "https://cdn11.bigcommerce.com/s-e14a6/images/stencil/320w/products/22/300/7__74486.1513139409.jpg?c=2",
    price: 119.99,
    oldPrice: 129.95,
    rating: 4,
  },
  
];

function groupIntoChunks(array, chunkSize) {
  const result = [];
  let current = [];

  array.forEach((item, index) => {
    current.push(item);
    if ((index + 1) % chunkSize === 0 || index === array.length - 1) {
      result.push(current);
      current = [];
    }
  });

  return result;
}

const ProductCard = ({ product }) => (
  <Card sx={{ width: 220, textAlign: "center", p: 2 }}>
    <CardMedia
      component="img"
      image={product.image}
      alt={product.name}
      sx={{ height: 150, objectFit: "contain" }}
    />
    <CardContent>
      <Typography variant="subtitle1">{product.name}</Typography>
      <Typography variant="h6">
        rs{product.price.toFixed(2)}
        {product.oldPrice && (
          <Typography component="span" variant="body2" color="text.secondary" sx={{ textDecoration: "line-through", ml: 1 }}>
            rs{product.oldPrice.toFixed(2)}
          </Typography>
        )}
      </Typography>
      <Box mt={1}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < product.rating ? "★" : "☆"}</span>
        ))}
      </Box>
    </CardContent>
  </Card>
);








const FeatureItem = ({ icon, title, description }) => (
  <Box display="flex" alignItems="center" gap={2}>
    {icon}
    <Box>
      <Typography variant="subtitle1" fontWeight="bold">
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Box>
  </Box>
);

const Navbar = () => {

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));


  const chunkSize = isMobile ? 1 : isTablet ? 2 : 4;
  const slides = groupIntoChunks(products, chunkSize);


const navItems = [
  'Home',
  'RSS Syndication',
  'Shipping & Returns',
  'Contact Us',
  'About Us',
  'More'
];



  return (
<header>
     <Box
        sx={{
          backgroundColor: '#f5f5f5',
          px: 4,
          py: 1,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width:"100%"
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            sx={{
              backgroundColor: '#2ecc71',
              width: 40,
              height: 40,
              borderRadius: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Tablet sx={{ color: '#fff' }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            BRANCHY
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={4}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Phone sx={{ color: '#999' }} />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold', color: '#666' }}>
                CALL US NOW
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Toll Free: <span style={{ color: '#555' }}>0123-456-789</span>
              </Typography>
            </Box>
          </Stack>

          <Badge badgeContent={0} color="error">
            <IconButton
              sx={{
                backgroundColor: '#ff5a5f',
                '&:hover': { backgroundColor: '#e63946' },
                p: 1.5,
              }}
            >
              <ShoppingBag sx={{ color: '#fff' }} />
            </IconButton>
          </Badge>
        </Stack>
      </Box>



     <Box
      sx={{
        backgroundColor: '#2e2e2e',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: 4,
        py: 1,
          }}
    >

      <Stack direction="row" spacing={4}>
        {navItems.map((item) => (
          <Typography
            key={item}
            sx={{
              color: '#fff',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            {item}
          </Typography>
        ))}
      </Stack>

      <Box
        component="form"
        onSubmit={(e) => e.preventDefault()}
        sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: '#fff',
          borderRadius: 0,
          overflow: 'hidden',
        }}
      >
        <InputBase
          placeholder="Search the store"
          sx={{
            px: 2,
            py: 1,
            width: { xs: 150, sm: 250 },
            fontSize: '0.9rem',
          }}
        />
        <Button
          type="submit"
          sx={{
            bgcolor: '#2eccaa',
            color: '#fff',
            px: 3,
            fontWeight: 'bold',
            borderRadius: 0,
            '&:hover': {
              bgcolor: '#27c3a1',
            },
          }}
        >
          SEARCH
        </Button>
      </Box>
    </Box>


      

  <Box sx={{display:"flex" ,alignItems:"center" ,justifyContent:"center"}}>
<FeatureItem
        icon={<AttachMoneyIcon fontSize="large" />}
        title="UP TO 5% REWARD"
        description="At vero eos et accusamus et iusto odio dignis"
      />

       <Divider orientation="vertical" flexItem sx={{ mx: 4 }} />

      <FeatureItem
        icon={<CalendarMonthIcon fontSize="large" />}
        title="DELIVERY SCHEDULE"
        description="At vero eos et accusamus et iusto odio dignis"
      />

       <Divider orientation="vertical" flexItem sx={{ mx: 4 }} />

       <FeatureItem
        icon={<RedeemIcon fontSize="large" />}
        title="SAME DAY SHIPPING"
        description="At vero eos et accusamus et iusto odio dignis"
      />
     </Box>







      <Box display="flex"  fontFamily="Arial, sans-serif">
      {/* Sidebar */}
      <Box
        width="250px"
        bgcolor="#e5e5e5"
        p={2}
        display="flex"
        flexDirection="column"
      >
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          color="white"
          bgcolor="#2DB283"
          p={1.5}
          mb={2}
          textAlign="center"
        >
          PRODUCT CATEGORIES
        </Typography>

        {[
          'Shop Commodore Mobiles',
          'Shop New Macintosh',
          'Shop IPod Mini / Pro',
          'Printers & Ink Cartridges',
          'Unique Home Furniture',
          'Smart & Classy Watches',
          'Silver Gold Jewellery',
          'Shoes With Comfort',
          'Abbott Health Care',
          'Training & Gym Instruments',
          'More Categories',
        ].map((item, index) => (
          <Box
            key={index}
            p={1}
            borderBottom="1px solid #ccc"
            fontSize="14px"
            color="#333"
            sx={{ cursor: 'pointer', '&:hover': { color: '#2DB283' } }}
          >
            {item}
          </Box>
        ))}
      </Box>

      <Box flexGrow={1}>
      
        <Box
          height="75%"
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          px={4}
          py={6}
          sx={{
            background: 'linear-gradient(to right, #0eb5c8, #23c0b9)',
            color: '#fff',
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold" color="#333">
              The <span style={{ fontWeight: 300 }}>Big</span> Offer Day
            </Typography>

            <Box
              bgcolor="rgba(0,0,0,0.2)"
              px={3}
              py={1.5}
              borderRadius="5px"
              mt={3}
              display="inline-block"
            >
              <Typography fontWeight="bold" color="#fdd835">
                EXTRA 20% OFF
              </Typography>
              <Typography fontSize="14px">ON SELECTED LAPTOP</Typography>
            </Box>
          </Box>

      
          <Box
            component="img"
            src="data:image/jpeg;base64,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"
            alt="Laptop"
            sx={{ maxWidth: '100%' }}
          />
        </Box>

      
        <Box display="flex" height="130px">
          {[
            { title: 'MOBILE COVERS', subtitle: 'Up To 50% Off' },
            { title: 'LED TV MONITORS', subtitle: 'For Desktop' },
            { title: 'BIG OFFER BRANCHY', subtitle: 'Laptop Sale' },
            { title: 'COFFEE MACHINE', subtitle: 'Latest Offers' },
          ].map((item, index) => (
            <Box
              key={index}
              flex={1}
              bgcolor={index === 2 ? '#006064' : '#035f67'}
              color="white"
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              sx={{
                borderRight: index !== 3 ? '1px solid #027478' : 'none',
              
              }}
            >
              <Typography fontWeight="bold" fontSize="14px">
                {item.title}
              </Typography>
              <Typography fontSize="13px" color="#FDD835">
                {item.subtitle}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>





<Box display="flex" gap={2} p={2} bgcolor="#e0f7fa">
      {/* Laptops Section */}
      
      <Box 
      
        flex={1}
        bgcolor="#038bedff"
        p={2}
        display="flex"
        flexDirection="column"
        alignItems="flex-start"
        justifyContent="center"
        borderRadius={2}
        
      >
        <Box
  component="img"
  src="data:image/jpeg;base64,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"
  alt="Laptop"
  sx={{ maxWidth: '100%' }}
/>
        <Typography variant="body1">Buy Online</Typography>
        
        <Typography variant="h6" fontWeight="bold" color="primary">The Best Laptops</Typography>

        <Box mt={1}>
          <Button variant="contained" color="warning" size="small">Hot Deal</Button>
        </Box>


      </Box>

  
      <Box 
        flex={1}
        bgcolor="#038bedff"
        p={2}
        display="flex"
        flexDirection="column"
        alignItems="flex-start"
        justifyContent="center"
        borderRadius={2}
      >
          <Box
  component="img"
  src="data:image/jpeg;base64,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"
  alt="Laptop"
  sx={{ maxWidth: '100%' }}
/>
        <Typography variant="body1">Large collection of</Typography>
        <Typography variant="h6" fontWeight="bold" color="primary">Speakers</Typography>
      </Box>

      {/* Everyday Low Prices Section */}
      <Box 
        flex={1}
        bgcolor="#038bedff"
        p={2}
        display="flex"
        flexDirection="column"
        alignItems="flex-start"
        justifyContent="center"
        borderRadius={2}
      >
        <Box
  component="img"
  src="data:image/jpeg;base64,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"
  alt="Laptop"
  sx={{ maxWidth: '100%' }}
/>
        <Typography variant="body1">
          <Typography component="span" color="primary">Everyday </Typography>
          <Typography component="span" fontWeight="bold" color="primary">Low Prices</Typography>
        </Typography>
        <Typography variant="body2">at Our Store</Typography>
        <Box mt={1}>
          <Button variant="contained" color="success" size="small">Up to 20% off</Button>
        </Box>
      </Box>
    </Box>





 <Carousel autoPlay={false} animation="slide" indicators={false} navButtonsAlwaysVisible>
      {slides.map((group, idx) => (
        <Grid container spacing={2} justifyContent="center" key={idx}>
          {group.map((prod) => (
            <Grid item key={prod.id}>
              <ProductCard product={prod} />
            </Grid>




          ))}
        </Grid>
      ))}
    </Carousel>




 
</header>








  )
}

export default Navbar;