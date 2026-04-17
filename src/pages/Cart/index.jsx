import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  IconButton,
  Flex,
  Heading,
  Image,
  Divider,
  Stat,
  StatLabel,
  StatNumber,
  Card,
  CardBody,
  Badge,
  Alert,
  AlertIcon,
  useColorModeValue,
  Grid
} from '@chakra-ui/react';
import { FiTrash2, FiShoppingBag, FiArrowLeft, FiShield, FiTruck, FiRotateCcw } from 'react-icons/fi';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useCart } from '../../context/cart';

const Cart = () => {
  const navigate = useNavigate();
  const { items, getItemsWithDetails, getCartTotals, updateQuantity, removeItem, clearCart } = useCart();

  const cartItems = getItemsWithDetails();
  const { subtotal, shipping, tax, total } = getCartTotals();

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const benefits = [
    { icon: FiShield, title: 'Secure Checkout', desc: 'Your payment info is safe' },
    { icon: FiTruck, title: 'Fast Delivery', desc: '2-3 day shipping' },
    { icon: FiRotateCcw, title: '30-Day Returns', desc: 'Hassle-free returns' }
  ];

  if (cartItems.length === 0) {
    return (
      <Box minH="60vh" display="flex" flexDirection="column" alignItems="center" justifyContent="center" py={12}>
        <VStack spacing={4}>
          <Icon as={FiShoppingBag} boxSize={16} color="gray.300" />
          <Heading size="md" color="gray.500">
            Your cart is empty
          </Heading>
          <Text color="gray.400">
            Looks like you haven't added anything yet
          </Text>
          <Button
            as={RouterLink}
            to="/products"
            colorScheme="brand"
            leftIcon={<FiArrowLeft />}
          >
            Continue Shopping
          </Button>
        </VStack>
      </Box>
    );
  }

  return (
    <Box py={8}>
      <Flex maxW="1400px" mx="auto" px={4} gap={8}>
        {/* Cart Items */}
        <Box flex={2}>
          <Flex justify="space-between" align="center" mb={6}>
            <Heading>Shopping Cart ({items.length} items)</Heading>
            <Button variant="ghost" colorScheme="red" onClick={clearCart}>
              Clear Cart
            </Button>
          </Flex>

          <VStack spacing={4} align="stretch">
            {cartItems.map(({ productId, quantity, price, product }) => (
              <Card
                key={productId}
                bg={bgColor}
                borderWidth="1px"
                borderColor={borderColor}
                overflow="hidden"
              >
                <CardBody>
                  <Grid templateColumns={{ base: '1fr', md: '80px 1fr auto' }} gap={4} alignItems="center">
                    {/* Product image */}
                    <GridItem>
                      <Image
                        src={product.image}
                        alt={product.name}
                        borderRadius="md"
                        w="80px"
                        h="80px"
                        objectFit="cover"
                        cursor="pointer"
                        onClick={() => navigate(`/products/${productId}`)}
                      />
                    </GridItem>

                    {/* Product details */}
                    <GridItem>
                      <VStack align="start" spacing={1}>
                        <Button
                          variant="link"
                          colorScheme="brand"
                          fontWeight="medium"
                          onClick={() => navigate(`/products/${productId}`)}
                          p={0}
                          h="auto"
                        >
                          {product.name}
                        </Button>
                        <Text fontSize="sm" color="gray.500">
                          {product.vendorId && `Vendor #${product.vendorId}`}
                        </Text>
                        <HStack spacing={2} wrap="wrap">
                          {product.tags.slice(0, 3).map(tag => (
                            <Badge key={tag} size="sm" variant="subtle" colorScheme="gray">
                              {tag.replace('-', ' ')}
                            </Badge>
                          ))}
                        </HStack>
                      </VStack>
                    </GridItem>

                    {/* Quantity and price */}
                    <GridItem>
                      <HStack spacing={4} justify="flex-end">
                        <HStack>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(productId, quantity - 1)}
                          >
                            -
                          </Button>
                          <Text w="40px" textAlign="center">{quantity}</Text>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateQuantity(productId, quantity + 1)}
                          >
                            +
                          </Button>
                        </HStack>
                        <Text fontWeight="bold" color="brand.600" minW="80px" textAlign="right">
                          ${(product.price * quantity).toFixed(2)}
                        </Text>
                        <IconButton
                          aria-label="Remove item"
                          icon={<FiTrash2 />}
                          size="sm"
                          variant="ghost"
                          colorScheme="red"
                          onClick={() => removeItem(productId)}
                        />
                      </HStack>
                    </GridItem>
                  </Grid>
                </CardBody>
              </Card>
            ))}
          </VStack>
        </Box>

        {/* Order Summary */}
        <Box flex={1}>
          <Card bg={bgColor} borderWidth="1px" borderColor={borderColor} position="sticky" top="100px">
            <CardBody>
              <VStack spacing={4} align="stretch">
                <Heading size="md">Order Summary</Heading>
                <Divider />

                <Flex justify="space-between">
                  <Text color="gray.600">Subtotal</Text>
                  <Text fontWeight="medium">${subtotal.toFixed(2)}</Text>
                </Flex>

                <Flex justify="space-between">
                  <Text color="gray.600">Shipping</Text>
                  <Text fontWeight="medium">
                    {shipping === 0 ? (
                      <Text as="span" color="green.500">Free</Text>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </Text>
                </Flex>

                {shipping === 0 && (
                  <Alert status="success" size="sm" borderRadius="md">
                    <AlertIcon />
                    <Text fontSize="xs">
                      Free shipping on orders over $50!
                    </Text>
                  </Alert>
                )}

                <Flex justify="space-between">
                  <Text color="gray.600">Tax (10%)</Text>
                  <Text fontWeight="medium">${tax.toFixed(2)}</Text>
                </Flex>

                <Divider />

                <Flex justify="space-between">
                  <Text fontWeight="bold" fontSize="lg">Total</Text>
                  <Text fontWeight="bold" fontSize="lg" color="brand.600">
                    ${total.toFixed(2)}
                  </Text>
                </Flex>

                <Button
                  colorScheme="brand"
                  size="lg"
                  mt={2}
                  onClick={() => navigate('/checkout')}
                  rightIcon={<FiArrowLeft />}
                >
                  Proceed to Checkout
                </Button>

                {/* Benefits */}
                <VStack spacing={2} mt={2}>
                  {benefits.map((benefit, idx) => (
                    <HStack key={idx} spacing={2}>
                      <Icon as={benefit.icon} color="brand.500" />
                      <VStack align="start" spacing={0}>
                        <Text fontSize="sm" fontWeight="medium">{benefit.title}</Text>
                        <Text fontSize="xs" color="gray.500">{benefit.desc}</Text>
                      </VStack>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            </CardBody>
          </Card>
        </Box>
      </Flex>
    </Box>
  );
};

export default Cart;
