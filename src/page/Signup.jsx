import * as React from 'react';
import { Badge, Box, Button, IconButton, InputBase, Link, Stack, Typography,Grid, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Phone, ShoppingBag, Tablet } from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';



const schema = yup.object({
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmpassword: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
     firstname: yup
    .string()
    .required("First Name is required"),

      lastname: yup
    .string()
    .required("Last Name is required"),


      companyname: yup
    .string()
    .required("Company Name is required"),

      phonenumber: yup
    .string()
    .min(10, "Phonenumber must be  10 characters")
    .required("Phonenumber is required"), 

        address: yup
    .string()
    .required("Address is required"),

    pincode: yup
    .string()
     .min(6, "Pincode must be at least 6 characters")
     .required("pincode is required")
});


const navItems = [
  'Home',
  'RSS Syndication',
  'Shipping & Returns',
  'Contact Us',
  'About Us',
  'More'
];

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal"
];


const Signup = () => {
 const [state, setState] = useState('');

  const handleStateChange = (event) => {
    setState(event.target.value);
  };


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

      {/* Right: Search Bar */}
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
        <Link href="#">Home</Link> / <Link href="#">Create Account</Link>
      </Typography>

      <Typography variant="body3" sx={{display:"flex",justifyContent:"center",textAlign:"center"}}>
NEW ACCOUNT
      </Typography>

     
    </Box>

</Box>



<Box>



  
<Box>
  <form onSubmit={handleSubmit(onSubmit)}>
   <Box sx={{ display: "flex", gap: 5 }}>
        <TextField
          label="Email Address"
          fullWidth
          type="email"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          label="Password"
          fullWidth
          type="password"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
      </Box>

<Box sx={{ display: "flex", gap: 5,mt:5 }}>
        <TextField
          label="Confirm Password"
          type="password"
          fullWidth
          {...register("confirmpassword")}
          error={!!errors.confirmpassword}
          helperText={errors.confirmpassword?.message}
        />
        <TextField
          label="First Name"
          fullWidth
          type="text"
          {...register("firstname")}
          error={!!errors.firstname}
          helperText={errors.firstname?.message}
        />
      </Box>

      <Box sx={{ display: "flex", gap: 5,mt:5 }}>
      
        <TextField
          label="Last Name"
          fullWidth
          type="text"
          {...register("lastname")}
          error={!!errors.lastname}
          helperText={errors.lastname?.message}
        />


  <TextField
          label="Company Name"
          type="text"
          fullWidth
          {...register("companyname")}
          error={!!errors.companyname}
          helperText={errors.companyname?.message}
        />


      </Box>


          <Box sx={{ display: "flex", gap: 5,mt:5 }}>
      
        <TextField
          label="Phone Number"
          fullWidth
          type="text"
          {...register("phonenumber")}
          error={!!errors.phonenumber}
          helperText={errors.phonenumber?.message}
        />


  <TextField
          label="Address"
          type="text"
          fullWidth
          {...register("address")}
          error={!!errors.address}
          helperText={errors.address?.message}
        />


      </Box>

<Box sx={{ display: "flex", gap: 5,mt:5 }}>

      <FormControl fullWidth required>
            <InputLabel>State/Province</InputLabel>
            <Select value={state} onChange={handleStateChange}>
              {states.map((stateName) => (
                <MenuItem key={stateName} value={stateName}>
                  {stateName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

 <TextField
          label="Pin Code"
          type="number"
          fullWidth
          {...register("pincode")}
          error={!!errors.pincode}
          helperText={errors.pincode?.message}
        />

</Box>


<Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
         <Button variant="contained" color="success" >
            SIGNUP
            </Button>
            </Box>
          </form> 
  
</Box>



      
     
        {/* <Grid item xs={12} sm={6}>
          <FormControl fullWidth required>
            <InputLabel>Country</InputLabel>
            <Select value="India" disabled>
              <MenuItem value="India">India</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
       
        </Grid> */}
     
    </Box>




    
        </header>
  );
};

export default Signup;
