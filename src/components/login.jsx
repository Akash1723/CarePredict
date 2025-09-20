import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth(); 
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log('Login data to be sent to backend:', data);

    // --- TO BE IMPLEMENTED ---
    // Here, you would make an API call to your backend's /login endpoint.
    // On success, you would typically save the user's token (e.g., JWT)
    // and redirect them to their dashboard.
    /*
    fetch('http://your-backend-api.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(result => {
      if (result.token) {
        localStorage.setItem('userToken', result.token);
        // Redirect to dashboard, e.g., using useNavigate() from react-router-dom
      } else {
        // Handle login error
      }
    })
    .catch(error => console.error('Error:', error));
    */

    // --- In a real app, your API call would go here ---
    // If the API call is successful:
    login(); // 3. Set the global state to logged in
    navigate('/'); // 4. Redirect to the homepage
    
    alert('Login form submitted! Check the console for the data.');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Patient Login</h2>
        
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
          
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Sign In
          </button>
        </form>

        {/* Link for Doctor Login */}
        <div className="text-center mt-6">
          <Link to="/doctor_login" className="text-sm font-medium text-blue-600 hover:text-blue-800">
            Are you a doctor?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;