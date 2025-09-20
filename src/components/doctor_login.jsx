// src/components/doctor_login.jsx

import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const DoctorLoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  // This function will be called when the form is successfully validated
  const onSubmit = (data) => {
    console.log('Doctor login data to be sent to backend:', data);

    // --- TO BE IMPLEMENTED ---
    // Here, you would make an API call to your backend's /doctor-login endpoint.
    // This would be a separate endpoint from the patient login.
    /*
    fetch('http://your-backend-api.com/doctors/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(result => {
      if (result.token) {
        // Handle successful doctor login, e.g., redirect to a doctor-specific dashboard
      } else {
        // Handle login error
      }
    })
    .catch(error => console.error('Error:', error));
    */
    
    alert('Doctor login form submitted! Check the console for the data.');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Doctor Login</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address"
                } 
              })}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              {...register('password', { required: 'Password is required' })}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            Sign In as Doctor
          </button>
        </form>

        {/* Link back to Patient Login */}
        <div className="text-center mt-6">
          <Link to="/login" className="text-sm font-medium text-blue-600 hover:text-blue-800">
            Are you a patient?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorLoginPage;