import React, { useState } from 'react';
import {
  Box,
  VStack,
  Text,
  Input,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Heading,
  Select,
  Checkbox,
  Link,
  Icon,
  SimpleGrid,
  useColorModeValue,
  Alert,
  AlertIcon,
  HStack
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiMapPin } from 'react-icons/fi';
import { useAuth } from '../../context/auth';
import { healthGoals } from '../../data/mockData';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    healthGoal: 'maintenance',
    dailyCalorieTarget: 2000,
    dietaryPreferences: []
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setApiError('');
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckbox = (pref) => {
    setFormData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(pref)
        ? prev.dietaryPreferences.filter(p => p !== pref)
        : [...prev.dietaryPreferences, pref]
    }));
  };

  const validateStep = (stepNum) => {
    const newErrors = {};

    if (stepNum === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 6) newErrors.password = 'Password must be 6+ chars';
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiError('');

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (error) {
      setApiError(error.message);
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
        maxW="600px"
      >
        <VStack spacing={6}>
          {/* Progress indicator */}
          <HStack spacing={4} w="full" justify="center">
            {[1, 2, 3].map(num => (
              <Box
                key={num}
                w="30px"
                h="30px"
                borderRadius="full"
                bg={step >= num ? 'brand.500' : 'gray.200'}
                color={step >= num ? 'white' : 'gray.500'}
                display="flex"
                alignItems="center"
                justifyContent="center"
                fontWeight="bold"
                fontSize="sm"
              >
                {num}
              </Box>
            ))}
          </HStack>

          {/* Error alert */}
          {apiError && (
            <Alert status="error" borderRadius="md" w="full">
              <AlertIcon />
              {apiError}
            </Alert>
          )}

          {/* Step 1: Account details */}
          {step === 1 && (
            <>
              <VStack spacing={2} textAlign="center">
                <Heading size="md">Create Your Account</Heading>
                <Text color="gray.500">Let's start with the basics</Text>
              </VStack>

              <FormControl isInvalid={!!errors.name} isRequired>
                <FormLabel>Full Name</FormLabel>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  leftIcon={<Icon as={FiUser} color="gray.400" />}
                />
                <FormErrorMessage>{errors.name}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.email} isRequired>
                <FormLabel>Email</FormLabel>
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

              <SimpleGrid columns={2} spacing={4} w="full">
                <FormControl isInvalid={!!errors.password} isRequired>
                  <FormLabel>Password</FormLabel>
                  <Input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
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

                <FormControl isInvalid={!!errors.confirmPassword} isRequired>
                  <FormLabel>Confirm Password</FormLabel>
                  <Input
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    rightIcon={
                      <Icon
                        as={showConfirm ? FiEyeOff : FiEye}
                        color="gray.400"
                        cursor="pointer"
                        onClick={() => setShowConfirm(!showConfirm)}
                      />
                    }
                  />
                  <FormErrorMessage>{errors.confirmPassword}</FormErrorMessage>
                </FormControl>
              </SimpleGrid>

              <Button
                colorScheme="brand"
                w="full"
                size="lg"
                onClick={handleNext}
              >
                Continue
              </Button>
            </>
          )}

          {/* Step 2: Health goals */}
          {step === 2 && (
            <>
              <VStack spacing={2} textAlign="center">
                <Heading size="md">Your Health Goals</Heading>
                <Text color="gray.500">Help us personalize your meal recommendations</Text>
              </VStack>

              <FormControl>
                <FormLabel>Primary Health Goal</FormLabel>
                <Select
                  name="healthGoal"
                  value={formData.healthGoal}
                  onChange={handleChange}
                >
                  {healthGoals.map(goal => (
                    <option key={goal.id} value={goal.id}>
                      {goal.name} - {goal.description}
                    </option>
                  ))}
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Daily Calorie Target</FormLabel>
                <Input
                  name="dailyCalorieTarget"
                  type="number"
                  value={formData.dailyCalorieTarget}
                  onChange={handleChange}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Dietary Preferences</FormLabel>
                <VStack align="start" spacing={2}>
                  {['vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb', 'gluten-free', 'organic'].map(pref => (
                    <Checkbox
                      key={pref}
                      isChecked={formData.dietaryPreferences.includes(pref)}
                      onChange={() => handleCheckbox(pref)}
                      colorScheme="brand"
                    >
                      {pref.charAt(0).toUpperCase() + pref.slice(1).replace('-', ' ')}
                    </Checkbox>
                  ))}
                </VStack>
              </FormControl>

              <HStack spacing={4} w="full">
                <Button variant="outline" onClick={handleBack}>
                  Back
                </Button>
                <Button colorScheme="brand" flex={1} onClick={handleNext}>
                  Continue
                </Button>
              </HStack>
            </>
          )}

          {/* Step 3: Address and Submit */}
          {step === 3 && (
            <>
              <VStack spacing={2} textAlign="center">
                <Heading size="md">Delivery Address</Heading>
                <Text color="gray.500">Where should we deliver your meals?</Text>
              </VStack>

              <SimpleGrid columns={2} spacing={4} w="full">
                <FormControl gridColumn="span 2">
                  <FormLabel>Street Address</FormLabel>
                  <Input
                    name="street"
                    placeholder="123 Main St, Apt 4B"
                    leftIcon={<Icon as={FiMapPin} color="gray.400" />}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>City</FormLabel>
                  <Input name="city" placeholder="San Francisco" />
                </FormControl>

                <FormControl>
                  <FormLabel>State</FormLabel>
                  <Input name="state" placeholder="CA" maxLength={2} />
                </FormControl>

                <FormControl>
                  <FormLabel>ZIP Code</FormLabel>
                  <Input name="zipCode" placeholder="94107" />
                </FormControl>

                <FormControl>
                  <FormLabel>Country</FormLabel>
                  <Input name="country" placeholder="USA" />
                </FormControl>
              </SimpleGrid>

              <FormControl>
                <Checkbox colorScheme="brand">
                  I agree to the Terms of Service and Privacy Policy
                </Checkbox>
              </FormControl>

              <HStack spacing={4} w="full">
                <Button variant="outline" onClick={handleBack}>
                  Back
                </Button>
                <Button
                  colorScheme="brand"
                  flex={1}
                  onClick={handleSubmit}
                  isLoading={isLoading}
                >
                  Create Account
                </Button>
              </HStack>
            </>
          )}

          {/* Login link */}
          <Text fontSize="sm" color="gray.500">
            Already have an account?{' '}
            <Link as={RouterLink} to="/login" color="brand.500" fontWeight="medium">
              Sign in
            </Link>
          </Text>
        </VStack>
      </Box>
    </Box>
  );
};

export default Register;
