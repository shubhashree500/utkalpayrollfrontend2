// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useRouter } from 'next/router';
// import Link from 'next/link';
// import Image from 'next/image';
// import { TextField, Button, FormControlLabel, Checkbox, IconButton, InputAdornment } from '@mui/material';
// import { Visibility, VisibilityOff } from '@mui/icons-material';
// import Swal from 'sweetalert2';
// import { login } from '../redux/actions/authActions';
// import { login_bg1, login_bg2, login_bg3, login_bg4, login_bg5, login_bg6 } from '../assets/admin/adminicon'; 

// const LoginPage: React.FC = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false); 
//   const [currentSlide, setCurrentSlide] = useState(0); 
//   const dispatch = useDispatch<any>();
//   const router = useRouter();
//   const { user, error } = useSelector((state: any) => state.auth);

//   const sliderImages = [ login_bg6]; 

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prevSlide) => (prevSlide + 1) % sliderImages.length);
//     }, 5000); // Change slide every 5 seconds
//     return () => clearInterval(interval);
//   }, [sliderImages.length]);

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     dispatch(login(username, password));
//   };

//   useEffect(() => {
//     if (user) {
//       if (user.user.role === 'sup-admin') {
//         router.push('/super-admin/dashboard');
//       } else if (user.user.role === 'admin') {
//         router.push('/admin/admin-dashboard');
//       } else if (user.user.role === 'sub-admin') {
//         router.push('/admin/admin-dashboard');
//       }else if (user.user.type ==='parent') {
//         router.push('/admin/admin-dashboard');
//       }
//     }
//     if (error) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Login Failed',
//         text: 'Incorrect username or password',
//         confirmButtonColor: '#3085d6',
//       });
//     }
//   }, [user, error, router]);

//   const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setUsername(e.target.value);
//   };

//   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setPassword(e.target.value);
//   };

//   const toggleShowPassword = () => {
//     setShowPassword(!showPassword);
//   };

//   return (
//     <div className="relative flex items-center justify-center min-h-screen">
//       {sliderImages.map((image, index) => (
//         <Image
//           key={index}
//           src={image.src}
//           alt={`Background ${index}`}
//           layout="fill"
//           className={`absolute inset-0 object-cover transition-opacity duration-1000 ${
//             currentSlide === index ? 'opacity-100' : 'opacity-0'
//           }`}
//         />
//       ))}
//       <div className="relative w-full max-w-md p-8 bg-slate-500 bg-opacity-40 backdrop-blur-md rounded-lg shadow-2xl">
//         <h2 className="text-2xl font-bold text-center text- mb-6">Login</h2>
//         <form className="space-y-6" onSubmit={handleSubmit}>
//           <div className="relative">
//             <TextField
//               label="UserName"
//               variant="outlined"
//               fullWidth
//               required
//               margin="normal"
//               value={username}
//               onChange={handleUsernameChange}
//               InputLabelProps={{
//                 style: { color: 'black' },
//               }}
//               InputProps={{
//                 style: { color: 'white', borderColor: 'white' },
//                 classes: {
//                   root: 'bg-transparent border-white rounded-lg focus:outline-none focus:border-blue-500',
//                 },
//               }}
//             />
//           </div>
//           <div className="relative">
//             <TextField
//               label="Password"
//               type={showPassword ? 'text' : 'password'}
//               variant="outlined"
//               fullWidth
//               required
//               margin="normal"
//               value={password}
//               onChange={handlePasswordChange}
//               autoComplete="current-password"
//               InputLabelProps={{
//                 style: { color: 'black' },
//               }}
//               InputProps={{
//                 style: { color: 'white', borderColor: 'blue' },
//                 classes: {
//                   root: 'bg-transparent border-white rounded-lg focus:outline-none focus:border-blue-500',
//                 },
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton
//                       onClick={toggleShowPassword}
//                       onMouseDown={(e) => e.preventDefault()}
//                       edge="end"
//                       style={{ color: 'white' }}
//                     >
//                       {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </div>
//           <div className="flex justify-between items-center">
//             <FormControlLabel
//               control={<Checkbox className="text-blue-500" />}
//               label="Remember me"
//               className="text-white"
//             />
//             <Link href="#">
//               <span className="text-blue-500 hover:underline">Forgot password?</span>
//             </Link>
//           </div>
//           <Button
//             type="submit"
//             variant="contained"
//             color="primary"
//             className="w-full py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
//           >
//             Log In
//           </Button>
//         </form>
//         {error && <div className="text-red-500 text-center mt-4">{error}</div>}
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { TextField, Button, FormControlLabel, Checkbox, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import Swal from 'sweetalert2';
import { login } from '../redux/actions/authActions';
import { logo, logowhite } from '../assets/dashboard';
import Head from 'next/head';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch<any>();
  const router = useRouter();
  const { user, error } = useSelector((state: any) => state.auth);

  useEffect(() => {
    if (user) {
      if (user.user.role === 'sup-admin') {
        router.push('/super-admin/dashboard');
      } else if (user.user.role === 'admin' || user.user.role === 'sub-admin' || user.user.type === 'parent') {
        router.push('/admin/admin-dashboard');
      }
    }
    if (error) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: 'Incorrect username or password',
        confirmButtonColor: '#3085d6',
      });
    }
  }, [user, error, router]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(login(username, password));
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
 
    <div className="flex min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      
      <div className="w-2/3 flex items-center justify-center bg-gradient-to-r from-blue-700 to-gray-900 text-white p-8">
        <div className="text-center">
          <div className="w-full h-40 max-w-xs mx-auto mb-4">
            <img
              src={logowhite.src} // Assuming you have an image
              alt="Rocket Illustration"
              className="w-full transform hover:scale-105 transition-transform duration-500"
            />
          </div>
          <h1 className="text-5xl font-extrabold text-white mb-4">Welcome to SmartLink Payroll</h1>
          <p className="text-lg mb-6">
            Manage your payroll seamlessly with a modern and user-friendly platform.
          </p>
        </div>
      </div>

      {/* Right Section (Login Form) */}
      <div className="w-1/2 flex items-center justify-center bg-gray-900 text-white p-10">
        <div className="w-full max-w-md bg-opacity-70 p-8 rounded-lg shadow-2xl backdrop-blur-sm">
          <h2 className="text-4xl font-bold text-center mb-6">User Login</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <TextField
              label="Username"
              variant="outlined"
              fullWidth
              required
              margin="normal"
              value={username}
              onChange={handleUsernameChange}
              InputLabelProps={{ style: { color: '#FFFFFF' } }}
              InputProps={{
                style: { color: '#FFFFFF', backgroundColor: '#2C2A40' },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#F7F7F7' },
                  '&:hover fieldset': { borderColor: '#B36DFF' },
                },
              }}
            />
            <TextField
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              fullWidth
              required
              margin="normal"
              value={password}
              onChange={handlePasswordChange}
              autoComplete="current-password"
              InputLabelProps={{ style: { color: '#FFFFFF' } }}
              InputProps={{
                style: { color: '#FFFFFF', backgroundColor: '#2C2A40' },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={toggleShowPassword}
                      edge="end"
                      style={{ color: '#FFFFFF' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#F7F7F7' },
                  '&:hover fieldset': { borderColor: '#B36DFF' },
                },
              }}
            />
            <div className="flex justify-between items-center">
              <FormControlLabel
                control={<Checkbox className="text-[#F7F7F7]" />}
                label="Remember me"
                className="text-[#F7F7F7]"
              />
              <Link href="#">
                <span className="text-[#F7F7F7] hover:underline">Forgot password?</span>
              </Link>
            </div>
            <Button
              type="submit"
              variant="contained"
              style={{ backgroundColor: '#B36DFF', color: '#F7F7F7' }}
              className="w-full py-3 rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-400 transition-all duration-300"
            >
              Log In
            </Button>
          </form>
        </div>
      </div>
    </div>
    
  );
};

export default LoginPage;


