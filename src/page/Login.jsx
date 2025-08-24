import * as React from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  InputBase,
  Badge,
  Stack,
  Button,
  Link,
  Grid,
  TextField,
  Paper,
  InputLabel,
} from '@mui/material';

import {
  Menu as MenuIcon,
  Search as SearchIcon,
  ShoppingBag,
  Phone,
  Tablet,
} from '@mui/icons-material';

import { styled, alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import API from "../api/Api"; 
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});


const navItems = [
  'Home',
  'RSS Syndication',
  'Shipping & Returns',
  'Contact Us',
  'About Us',
  'More'
];

const Login = () => {

    const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });




    const onSubmit = async (data) => {
    try {
       const response = await API.get(`/users?email=${data.email}`);
      if (response.data.length === 0) {
        alert("No account found. Please sign up first.");
        navigate("/signup");
        return;
      }

      const user = response.data[0];
      if (user.password === data.password) {
        localStorage.setItem("loginData", JSON.stringify(user));
        alert("Login successful!");
        navigate("/admin/list");
      } else {
        alert("Password does not match");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    }
  };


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
      {/* Left: Nav Links */}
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


<Box>
<Box sx={{  p: 4 }}>
      {/* Breadcrumb */}
      <Typography variant="body2" sx={{ mb: 2,paddingLeft:27 }}>
        <Link href="#">Home</Link> / <Link href="#">Login</Link>
      </Typography>

      {/* Login Section */}
      <Grid container spacing={4} sx={{display:'flex',justifyContent:'space-evenly'}}>
        {/* Login Form */}
        <Grid >
          <Typography variant="h5">LOGIN</Typography>

          <Box component="form" noValidate autoComplete="off">
          <form onSubmit={handleSubmit(onSubmit)}>
          <InputLabel>Email</InputLabel>
          <TextField
            fullWidth
            margin="normal"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <InputLabel>Password</InputLabel>
          <TextField
            fullWidth
            type="password"
            margin="normal"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
            <Box sx={{ display: 'flex',  alignItems: 'center', mt: 2 }}>
              <Button variant="contained" color="success" sx={{ mr: 2 }}>
                LOGIN
              </Button>
              <Link href="#" underline="hover">Forgot your password?</Link>
            </Box>
            </form>
          </Box>
        </Grid>

        {/* New Customer Box */}
          
        <Grid>
          <Paper elevation={2} sx={{ p: 4, backgroundColor: '#f7f7f7' }}>
            <Typography variant="h6" gutterBottom>New Customer?</Typography>
            <Typography variant="body2" gutterBottom>
              Create an account with us and you'll be able to:
            </Typography>
            <ul style={{ paddingLeft: '20px' }}>
              <li><Typography variant="body2">Check out faster</Typography></li>
              <li><Typography variant="body2">Save multiple shipping addresses</Typography></li>
              <li><Typography variant="body2">Access your order history</Typography></li>
              <li><Typography variant="body2">Track new orders</Typography></li>
              <li><Typography variant="body2">Save items to your Wish List</Typography></li>
            </ul>
            <Button variant="contained" color="success">
              CREATE ACCOUNT
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>

</Box>
    
        </header>
  );
};

export default Login;
