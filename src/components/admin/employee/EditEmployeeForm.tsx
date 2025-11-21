// // components/EditEmployeeForm.tsx
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {apiClient} from "../../../../config/route.config";
// import Swal from 'sweetalert2';
// import { Dialog, DialogActions, DialogContent, DialogTitle, TextField, Button } from '@mui/material';

// interface EditEmployeeFormProps {
//   open: boolean;
//   handleClose: () => void;
//   employeeId: number;
// }

// const EditEmployeeForm: React.FC<EditEmployeeFormProps> = ({ open, handleClose, employeeId }) => {
//   const [employeeData, setEmployeeData] = useState<any>({ first_name: '', last_name: '', phone_number: '', email: '', blood_group: '' });
  
//   useEffect(() => {
//     if (employeeId) {
//       apiClient.get(`/employee/${employeeId}`)
//         .then(response => setEmployeeData(response.data))
//         .catch(error => console.error('Error fetching employee data:', error));
//     }
//   }, [employeeId]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setEmployeeData({ ...employeeData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async () => {
//     try {
//       await apiClient.put(`/employee/update/${employeeId}`, employeeData);
//       Swal.fire({
//         icon: 'success',
//         title: 'Employee updated successfully!',
//         showConfirmButton: false,
//         timer: 1500
//       });
//       handleClose();
//     } catch (error) {
//       console.error('Error updating employee:', error);
//       Swal.fire({
//         icon: 'error',
//         title: 'Oops...',
//         text: 'Failed to update employee'
//       });
//     }
//   };

//   return (
//     <Dialog open={open} onClose={handleClose}>
//       <DialogTitle>Edit Employee</DialogTitle>
//       <DialogContent>
//         <TextField
//           label="First Name"
//           name="first_name"
//           value={employeeData.first_name}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         />
//         <TextField
//           label="Last Name"
//           name="last_name"
//           value={employeeData.last_name}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         />
//         <TextField
//           label="Phone Number"
//           name="phone_number"
//           value={employeeData.phone_number}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         />
//         <TextField
//           label="Email"
//           name="email"
//           value={employeeData.email}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         />
//         <TextField
//           label="Blood Group"
//           name="blood_group"
//           value={employeeData.blood_group}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         />
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={handleClose} color="primary">Cancel</Button>
//         <Button onClick={handleSubmit} color="primary">Save</Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default EditEmployeeForm;
import React, { useState, useEffect } from 'react';
import { apiClient } from "../../../../config/route.config";
import Swal from 'sweetalert2';
import { Dialog, DialogActions, DialogContent, DialogTitle, TextField, Button } from '@mui/material';

interface EditEmployeeFormProps {
  open: boolean;
  handleClose: () => void;
  empid: string;
}

const EditEmployeeForm: React.FC<EditEmployeeFormProps> = ({ open, handleClose, empid }) => {
  const [employeeData, setEmployeeData] = useState<any>({});
  const [selectedImage, setSelectedImage] = useState<File | null>(null); // State for selected image

  useEffect(() => {
    console.log('useEffect triggered, empid:', empid); // Check when useEffect is triggered and what empid is
  
    const fetchEmployeeData = async () => {
      if (empid) {
        console.log('Fetching data for empid:', empid); // Log empid when the fetch starts
        try {
          const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
          console.log('Access token:', token); // Log the token to ensure it is being retrieved correctly
  
          const response = await apiClient.get(`/employee/get/${empid}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
            withCredentials: true,
          });
  
          console.log('Fetched employee data:', response.data); // Log the fetched data
          setEmployeeData(response.data); // Ensure the structure of response.data matches the state
  
        } catch (error) {
          console.error('Error fetching employee data:', error);
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Failed to fetch employee data'
          });
        }
      } else {
        console.log('empid is null or undefined'); // Log if empid is falsy
      }
    };
  
    fetchEmployeeData();
  }, [empid]);

  // Handle text field change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployeeData({ ...employeeData, [e.target.name]: e.target.value });
  };

  // Handle image file selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');

      const formData = new FormData();
      Object.keys(employeeData).forEach(key => {
        formData.append(key, employeeData[key]);
      });

      // Append the selected image if any
      if (selectedImage) {
        formData.append('image', selectedImage);
      }

      await apiClient.put(`/employee/update/${empid}`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data', // Ensure multipart/form-data is set for file upload
        },
        withCredentials: true,
      });

      Swal.fire({
        icon: 'success',
        title: 'Employee updated successfully!',
        showConfirmButton: false,
        timer: 1500
      });
      handleClose();
    } catch (error) {
      console.error('Error updating employee:', error);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Failed to update employee'
      });
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Edit Employee profile:</DialogTitle>
      <DialogContent>
          {/* Image Upload Field */}
          <div style={{ margin: '20px 0' }}>
            <label htmlFor="">Upload your profile image: </label><br/>
          <input
            accept="image/*"
            type="file"
            onChange={handleImageChange}
          />
          {/* {selectedImage && <p>Selected image/file: {selectedImage.name}</p>} */}
        </div>
        {Object.keys(employeeData).map((key) => (
          <TextField
            key={key}
            label={key.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase())}
            name={key}
            value={employeeData[key]}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
        ))}

      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="primary">Cancel</Button>
        <Button onClick={handleSubmit} color="primary">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditEmployeeForm;
