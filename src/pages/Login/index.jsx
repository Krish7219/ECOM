import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Checkbox,
  Link,
  Heading,
  Icon,
  useColorModeValue,
  Alert,
  AlertIcon,
  SimpleGrid
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../../context/auth';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: 'john.doe@email.com', // Pre-fill for demo
    password: 'password123'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setApiError('');
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setApiError('');

    try {
      await login(formData.email, formData.password);
      navigate('/');
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Demo quick login
  const quickLogin = async (email, password) => {
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box minH="80vh" display="flex" alignItems="center" justifyContent="center" py={12} px={4}>
      <Box
        bg={bgColor}
        p={8}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={borderColor}
        shadow="lg"
        w="full"
        maxW="480px"
      >
        <VStack spacing={6}>
          {/* Header */}
          <VStack spacing={2} textAlign="center">
            <Heading size="lg" color="brand.600">
              Welcome Back
            </Heading>
            <Text color="gray.500">
              Sign in to your NutriCart account
            </Text>
          </VStack>

          {/* Error alert */}
          {apiError && (
            <Alert status="error" borderRadius="md">
              <AlertIcon />
              {apiError}
            </Alert>
          )}

          {/* Login form */}
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <VStack spacing={4}>
              <FormControl isInvalid={!!errors.email} isRequired>
                <FormLabel>Email Address</FormLabel>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  leftIcon={<Icon as={FiMail} color="gray.400" />}
                />
                <FormErrorMessage>{errors.email}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.password} isRequired>
                <FormLabel>Password</FormLabel>
                <Input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  leftIcon={<Icon as={FiLock} color="gray.400" />}
                  rightIcon={
                    <Icon
                      as={showPassword ? FiEyeOff : FiEye}
                      color="gray.400"
                      cursor="pointer"
                      onClick={() => setShowPassword(!showPassword)}
                    />
                  }
                />
                <FormErrorMessage>{errors.password}</FormErrorMessage>
              </FormControl>

              <HStack justify="space-between" w="full">
                <Checkbox colorScheme="brand" size="sm">
                  Remember me
                </Checkbox>
                <Link
                  as={RouterLink}
                  to="/forgot-password"
                  color="brand.500"
                  fontSize="sm"
                >
                  Forgot password?
                </Link>
              </HStack>

              <Button
                type="submit"
                colorScheme="brand"
                size="lg"
                w="full"
                isLoading={isLoading}
              >
                Sign In
              </Button>
            </VStack>
          </form>

          {/* Demo accounts */}
          <Box w="full" p={4} bg="gray.50" borderRadius="md">
            <Text fontSize="sm" fontWeight="medium" mb={2} color="gray.600">
              Demo Accounts (click to login):
            </Text>
            <SimpleGrid columns={2} spacing={2}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => quickLogin('john.doe@email.com', 'password123')}
              >
                Regular User
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => quickLogin('admin@nutricart.com', 'admin123')}
              >
                Admin
              </Button>
            </SimpleGrid>
          </Box>

          {/* Register link */}
          <HStack spacing={1}>
            <Text color="gray.600">Don't have an account?</Text>
            <Link as={RouterLink} to="/register" color="brand.500" fontWeight="medium">
              Sign up free
            </Link>
          </HStack>
        </VStack>
      </Box>
    </Box>
  );
};

export default Login;
