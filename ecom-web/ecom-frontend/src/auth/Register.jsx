import React, { useState, useEffect } from 'react';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Link,
  LinearProgress,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../api/registerApi'; // Adjust path as needed

// Password validation utility
const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

const getPasswordStrength = (password) => {
  let score = 0;
  
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
  
  if (score <= 2) return { strength: 'Weak', color: 'error', progress: 25 };
  if (score === 3) return { strength: 'Medium', color: 'warning', progress: 50 };
  if (score === 4) return { strength: 'Good', color: 'info', progress: 75 };
  return { strength: 'Strong', color: 'success', progress: 100 };
};

const Register = () => {
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [passwordValidation, setPasswordValidation] = useState({ isValid: false, errors: [] });
  const [passwordStrength, setPasswordStrength] = useState({ strength: '', color: '', progress: 0 });

  useEffect(() => {
    if (formData.password) {
      const validation = validatePassword(formData.password);
      const strength = getPasswordStrength(formData.password);
      setPasswordValidation(validation);
      setPasswordStrength(strength);
    } else {
      setPasswordValidation({ isValid: false, errors: [] });
      setPasswordStrength({ strength: '', color: '', progress: 0 });
    }
  }, [formData.password]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required.');
      return;
    }

    if (!passwordValidation.isValid) {
      setError('Please fix the password requirements.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      }).unwrap();

      setSuccess('Registration successful!');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      console.error(err);
      setError(err?.data?.message || 'Something went wrong!');
    }
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5} p={3} boxShadow={3} borderRadius={2}>
        <Typography variant="h5" mb={2} textAlign="center">
          Register
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
          />

          {/* Password Strength Indicator */}
          {formData.password && (
            <Box sx={{ mt: 1, mb: 2 }}>
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Typography variant="caption">Password Strength:</Typography>
                <Chip 
                  label={passwordStrength.strength} 
                  color={passwordStrength.color}
                  size="small"
                />
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={passwordStrength.progress}
                color={passwordStrength.color}
                sx={{ height: 6, borderRadius: 3 }}
              />
            </Box>
          )}

          {/* Password Requirements */}
          {formData.password && passwordValidation.errors.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="caption" color="error" display="block" mb={1}>
                Password Requirements:
              </Typography>
              {passwordValidation.errors.map((error, index) => (
                <Typography key={index} variant="caption" color="error" display="block">
                  • {error}
                </Typography>
              ))}
            </Box>
          )}

          <TextField
            fullWidth
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            margin="normal"
            error={formData.confirmPassword && formData.password !== formData.confirmPassword}
            helperText={
              formData.confirmPassword && formData.password !== formData.confirmPassword
                ? 'Passwords do not match'
                : ''
            }
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            type="submit"
            disabled={isLoading || !passwordValidation.isValid}
          >
            {isLoading ? 'Registering...' : 'Register'}
          </Button>
        </form>

        {/* Login Link */}
        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            Already have an account?{' '}
            <Link
              component="button"
              variant="body2"
              onClick={handleLoginClick}
              sx={{
                textDecoration: 'none',
                cursor: 'pointer',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default Register;