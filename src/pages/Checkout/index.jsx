import React, { useState, useEffect } from 'react';

const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Icon,
  Heading,
  Flex,
  Divider,
  Radio,
  RadioGroup,
  Stack,
  Checkbox,
  Grid,
  GridItem,
  SimpleGrid,
  Card,
  CardBody,
  Badge,
  IconButton,
  Alert,
  AlertIcon,
  useColorModeValue,
  Spinner
} from '@chakra-ui/react';
import { FiCreditCard, FiTruck, FiCheck, FiMapPin, FiLock } from 'react-icons/fi';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useCart } from '../../context/cart';
import { useAuth } from '../../context/auth';
import { useUser } from '../../context/user';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getItemsWithDetails, getCartTotals, clearCart } = useCart();
  const { addLoyaltyPoints } = useUser();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const cartItems = getItemsWithDetails();
  const { subtotal, shipping, tax, total } = getCartTotals();

  const [shippingData, setShippingData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: 'USA'
  });

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    saveCard: false
  });

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const handleShippingChange = (field, value) => {
    setShippingData(prev => ({ ...prev, [field]: value }));
  };

  const handlePaymentChange = (field, value) => {
    setPaymentData(prev => ({ ...prev, [field]: value }));
  };

  const validateShipping = () => {
    const required = ['fullName', 'email', 'phone', 'street', 'city', 'state', 'zipCode', 'country'];
    for (const field of required) {
      if (!shippingData[field]) {
        alert(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }
    return true;
  };

  const validatePayment = () => {
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validatePayment()) return;

    setLoading(true);

    const res = await loadRazorpay();

    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      setLoading(false);
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_dummy_key',
      amount: Math.round(total * 100),
      currency: 'USD',
      name: 'NutriCart Checkout',
      description: 'Order Payment',
      handler: function (response) {
        // Generate order ID
        const newOrderId = `ORD-${Date.now().toString().slice(-6)}`;
        setOrderId(newOrderId);

        // Add loyalty points (10 points per dollar)
        const pointsEarned = Math.floor(total);
        addLoyaltyPoints(pointsEarned);

        // Clear cart
        clearCart();

        setOrderComplete(true);
        setLoading(false);
      },
      prefill: {
        name: shippingData.fullName,
        email: shippingData.email,
        contact: shippingData.phone
      },
      notes: {
        address: `${shippingData.street}, ${shippingData.city}`
      },
      theme: {
        color: '#38A169'
      },
      modal: {
        ondismiss: function() {
          setLoading(false);
        }
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.on('payment.failed', function (response){
        alert('Payment Failed: ' + response.error.description);
        setLoading(false);
    });
    paymentObject.open();
  };

  const steps = [
    { id: 1, title: 'Shipping', icon: FiTruck },
    { id: 2, title: 'Payment', icon: FiCreditCard },
    { id: 3, title: 'Review', icon: FiCheck }
  ];

  const getStepStatus = (stepNum) => {
    if (stepNum < step) return 'completed';
    if (stepNum === step) return 'current';
    return 'upcoming';
  };

  if (orderComplete) {
    return (
      <Box minH="60vh" display="flex" alignItems="center" justifyContent="center" py={12}>
        <VStack spacing={6} textAlign="center">
          <Box
            w="100px"
            h="100px"
            borderRadius="full"
            bg="green.500"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Icon as={FiCheck} boxSize={16} color="white" />
          </Box>
          <VStack spacing={2}>
            <Heading size="lg" color="green.600">
              Order Placed Successfully!
            </Heading>
            <Text>
              Order ID: <Text as="span" fontWeight="bold">{orderId}</Text>
            </Text>
            <Text color="gray.600">
              Thank you for your purchase. You earned {Math.floor(total)} loyalty points!
            </Text>
          </VStack>
          <HStack spacing={4}>
            <Button as={RouterLink} to="/dashboard" colorScheme="brand">
              View Order
            </Button>
            <Button as={RouterLink} to="/products" variant="outline">
              Continue Shopping
            </Button>
          </HStack>
        </VStack>
      </Box>
    );
  }

  return (
    <Box py={8}>
      <Flex maxW="1200px" mx="auto" px={4} gap={8}>
        {/* Main checkout form */}
        <Box flex={2}>
          {/* Progress Steps */}
          <HStack spacing={4} mb={8}>
            {steps.map(s => (
              <HStack key={s.id} spacing={2}>
                <Box
                  w="40px"
                  h="40px"
                  borderRadius="full"
                  bg={
                    getStepStatus(s.id) === 'completed' ? 'green.500' :
                    getStepStatus(s.id) === 'current' ? 'brand.500' : 'gray.200'
                  }
                  color={
                    getStepStatus(s.id) === 'current' || getStepStatus(s.id) === 'completed' ? 'white' : 'gray.500'
                  }
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Icon as={s.icon} />
                </Box>
                <Text
                  fontWeight={getStepStatus(s.id) === 'current' ? 'bold' : 'normal'}
                  color={getStepStatus(s.id) === 'upcoming' ? 'gray.400' : 'inherit'}
                >
                  {s.title}
                </Text>
              </HStack>
            ))}
          </HStack>

          {/* Step 1: Shipping */}
          {step === 1 && (
            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
              <CardBody>
                <VStack spacing={4} align="stretch">
                  <Flex align="center" gap={2}>
                    <Icon as={FiMapPin} color="brand.500" />
                    <Text fontSize="lg" fontWeight="bold">Shipping Address</Text>
                  </Flex>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                    <FormControl isRequired>
                      <FormLabel>Full Name</FormLabel>
                      <Input
                        value={shippingData.fullName}
                        onChange={(e) => handleShippingChange('fullName', e.target.value)}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Email</FormLabel>
                      <Input
                        type="email"
                        value={shippingData.email}
                        onChange={(e) => handleShippingChange('email', e.target.value)}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Phone</FormLabel>
                      <Input
                        value={shippingData.phone}
                        onChange={(e) => handleShippingChange('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Street Address</FormLabel>
                      <Input
                        value={shippingData.street}
                        onChange={(e) => handleShippingChange('street', e.target.value)}
                        placeholder="123 Main St"
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>City</FormLabel>
                      <Input
                        value={shippingData.city}
                        onChange={(e) => handleShippingChange('city', e.target.value)}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>State</FormLabel>
                      <Input
                        value={shippingData.state}
                        onChange={(e) => handleShippingChange('state', e.target.value)}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>ZIP Code</FormLabel>
                      <Input
                        value={shippingData.zipCode}
                        onChange={(e) => handleShippingChange('zipCode', e.target.value)}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel>Country</FormLabel>
                      <Input
                        value={shippingData.country}
                        onChange={(e) => handleShippingChange('country', e.target.value)}
                      />
                    </FormControl>
                  </SimpleGrid>

                  <Checkbox colorScheme="brand" mt={2}>
                    Use same address for billing
                  </Checkbox>
                </VStack>
              </CardBody>
            </Card>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
              <CardBody>
                <VStack spacing={4} align="stretch">
                  <Flex align="center" gap={2}>
                    <Icon as={FiCreditCard} color="brand.500" />
                    <Text fontSize="lg" fontWeight="bold">Payment Method</Text>
                  </Flex>

                  <RadioGroup defaultValue="razorpay">
                    <Stack spacing={4}>
                      <Radio value="razorpay" colorScheme="brand">
                        <HStack spacing={2}>
                          <Icon as={FiCreditCard} />
                          <Text>Pay securely with Razorpay</Text>
                        </HStack>
                      </Radio>
                    </Stack>
                  </RadioGroup>

                  <Divider />

                  <Alert status="info" borderRadius="md" mt={2}>
                    <AlertIcon />
                    <Text fontSize="sm">
                      You will be securely redirected to Razorpay to complete your payment upon placing the order.
                    </Text>
                  </Alert>
                </VStack>
              </CardBody>
            </Card>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <VStack spacing={4} align="stretch">
              <Card bg={bgColor} borderWidth="1px" borderColor={borderColor}>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Heading size="md">Order Review</Heading>

                    <Box>
                      <Text fontWeight="bold" mb={2}>Shipping Address</Text>
                      <Text>
                        {shippingData.fullName}<br />
                        {shippingData.street}<br />
                        {shippingData.city}, {shippingData.state} {shippingData.zipCode}<br />
                        {shippingData.country}
                      </Text>
                    </Box>

                    <Divider />

                    <Box>
                      <Text fontWeight="bold" mb={2}>Payment Method</Text>
                      <Text>
                        Razorpay Secure Checkout
                      </Text>
                    </Box>

                    <Divider />

                    <Box>
                      <Text fontWeight="bold" mb={2}>Order Items</Text>
                      <VStack spacing={2} align="stretch">
                        {cartItems.map(({ productId, quantity, price, product }) => (
                          <HStack key={productId} justify="space-between">
                            <Text>
                              {product.name} x {quantity}
                            </Text>
                            <Text>${(price * quantity).toFixed(2)}</Text>
                          </HStack>
                        ))}
                      </VStack>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </VStack>
          )}

          {/* Navigation buttons */}
          <Flex justify="space-between" mt={6}>
            <Button
              variant="outline"
              onClick={() => step > 1 ? setStep(prev => prev - 1) : navigate('/cart')}
            >
              {step === 1 ? 'Back to Cart' : 'Back'}
            </Button>
            {step < 3 ? (
              <Button
                colorScheme="brand"
                onClick={() => {
                  if (step === 1 && validateShipping()) {
                    setStep(2);
                  } else if (step === 2 && validatePayment()) {
                    setStep(3);
                  }
                }}
              >
                Continue
              </Button>
            ) : (
              <Button
                colorScheme="brand"
                onClick={handlePlaceOrder}
                isLoading={loading}
                loadingText="Processing..."
                leftIcon={loading ? null : <FiLock />}
              >
                Place Order
              </Button>
            )}
          </Flex>
        </Box>

        {/* Order Summary Sidebar */}
        <Box flex={1}>
          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} position="sticky" top="100px">
            <CardBody>
              <VStack spacing={4} align="stretch">
                <Heading size="md">Order Summary</Heading>
                <Divider />

                <VStack spacing={2} align="stretch">
                  {cartItems.map(({ productId, quantity, price, product }) => (
                    <HStack key={productId} justify="space-between">
                      <VStack align="start" spacing={0}>
                        <Text fontSize="sm" noOfLines={1} maxW="180px">
                          {product.name}
                        </Text>
                        <Text fontSize="xs" color="gray.500">x{quantity}</Text>
                      </VStack>
                      <Text fontSize="sm">${(price * quantity).toFixed(2)}</Text>
                    </HStack>
                  ))}
                </VStack>

                <Divider />

                <Flex justify="space-between">
                  <Text color="gray.600">Subtotal</Text>
                  <Text>${subtotal.toFixed(2)}</Text>
                </Flex>

                <Flex justify="space-between">
                  <Text color="gray.600">Shipping</Text>
                  <Text>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</Text>
                </Flex>

                <Flex justify="space-between">
                  <Text color="gray.600">Tax</Text>
                  <Text>${tax.toFixed(2)}</Text>
                </Flex>

                <Divider />

                <Flex justify="space-between">
                  <Text fontWeight="bold" fontSize="lg">Total</Text>
                  <Text fontWeight="bold" fontSize="lg" color="brand.600">
                    ${total.toFixed(2)}
                  </Text>
                </Flex>

                <Badge colorScheme="yellow" variant="subtle" display="flex" alignItems="center" gap={2}>
                  <Icon as={FiLock} />
                  Secure Checkout
                </Badge>
              </VStack>
            </CardBody>
          </Card>
        </Box>
      </Flex>
    </Box>
  );
};

export default Checkout;
