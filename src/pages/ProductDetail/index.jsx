import React, { useState, useEffect } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Image,
  Icon,
  Badge,
  Heading,
  Divider,
  Grid,
  GridItem,
  Flex,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  Tooltip,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Wrap,
  WrapItem,
  Alert,
  AlertIcon,
  useColorModeValue,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Spinner,
  IconButton,
  SimpleGrid
} from '@chakra-ui/react';
import { FiShoppingCart, FiHeart, FiShare2, FiStar, FiClock, FiThermometer, FiTruck, FiPackage } from 'react-icons/fi';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cart';
import { useAuth } from '../../context/auth';
import { mockProducts, healthGoals } from '../../data/mockData';
import ProductCard from '../../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  useEffect(() => {
    const found = mockProducts.find(p => p.id === parseInt(id));
    if (found) {
      setProduct(found);
    } else {
      navigate('/products');
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    addItem(product.id, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (!product) {
    return (
      <Flex justify="center" align="center" h="60vh">
        <Spinner size="xl" color="brand.500" />
      </Flex>
    );
  }

  // Get related products (same category, different product)
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Get frequently bought together items (items with common tags)
  const frequentlyBought = mockProducts
    .filter(p =>
      p.id !== product.id &&
      p.tags.some(tag => product.tags.includes(tag))
    )
    .slice(0, 3);

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <Box py={8}>
      <Box maxW="1400px" mx="auto" px={4}>
        {/* Breadcrumb */}
        <HStack spacing={2} mb={6} color="gray.500" fontSize="sm">
          <Text cursor="pointer" _hover={{ color: 'brand.500' }} onClick={() => navigate('/')}>Home</Text>
          <Text>/</Text>
          <Text cursor="pointer" _hover={{ color: 'brand.500' }} onClick={() => navigate('/products')}>Products</Text>
          <Text>/</Text>
          <Text cursor="pointer" _hover={{ color: 'brand.500' }} onClick={() => navigate(`/products?category=${product.category}`)}>
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </Text>
          <Text>/</Text>
          <Text color="brand.500">{product.name}</Text>
        </HStack>

        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={8}>
          {/* Image Gallery */}
          <GridItem>
            <VStack spacing={4} align="start">
              <Box
                borderRadius="lg"
                overflow="hidden"
                bg="gray.100"
                boxShadow="md"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  w="full"
                  h="400px"
                  objectFit="cover"
                />
              </Box>

              {/* Thumbnail gallery */}
              {product.images && product.images.length > 1 && (
                <Wrap spacing={2}>
                  {product.images.map((img, idx) => (
                    <WrapItem key={idx}>
                      <Box
                        w="80px"
                        h="80px"
                        borderRadius="md"
                        overflow="hidden"
                        borderWidth="2px"
                        borderColor={idx === 0 ? 'brand.500' : 'transparent'}
                        cursor="pointer"
                      >
                        <Image src={img} alt={`${product.name} ${idx + 1}`} w="full" h="full" objectFit="cover" />
                      </Box>
                    </WrapItem>
                  ))}
                </Wrap>
              )}
            </VStack>
          </GridItem>

          {/* Product Info */}
          <GridItem>
            <VStack align="start" spacing={4}>
              {/* Header */}
              <HStack justify="space-between" w="full">
                <Badge colorScheme="brand">Vendor #{product.vendorId}</Badge>
                {discount > 0 && (
                  <Badge colorScheme="red">{discount}% OFF</Badge>
                )}
              </HStack>

              <Box>
                <Heading size="lg">{product.name}</Heading>
                <HStack mt={2}>
                  <HStack>
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        as={FiStar}
                        size={16}
                        color={i < Math.floor(product.rating) ? 'yellow.400' : 'gray.300'}
                      />
                    ))}
                  </HStack>
                  <Text color="gray.500">({product.reviewCount} reviews)</Text>
                  <Text color="gray.400">|</Text>
                  <Text color="gray.500">Trend Score: {product.trendScore}</Text>
                </HStack>
              </Box>

              <Text fontSize="2xl" fontWeight="bold" color="brand.600">
                ${product.price.toFixed(2)}
                {product.originalPrice > product.price && (
                  <Text
                    as="span"
                    fontSize="md"
                    color="gray.400"
                    textDecoration="line-through"
                    ml={2}
                  >
                    ${product.originalPrice.toFixed(2)}
                  </Text>
                )}
              </Text>

              <Text color="gray.600">{product.description}</Text>

              {/* Quick Stats */}
              <Grid templateColumns="repeat(4, 1fr)" gap={4} w="full" my={4}>
                <Stat textAlign="center">
                  <StatLabel><Icon as={FiClock} /> Prep</StatLabel>
                  <StatNumber fontSize="md">{product.prepTime}</StatNumber>
                </Stat>
                <Stat textAlign="center">
                  <StatLabel><Icon as={FiThermometer} /> Cals</StatLabel>
                  <StatNumber fontSize="md">{product.nutrition.calories}</StatNumber>
                </Stat>
                <Stat textAlign="center">
                  <StatLabel><Icon as={FiPackage} /> Serv.</StatLabel>
                  <StatNumber fontSize="md">{product.servings}</StatNumber>
                </Stat>
                <Stat textAlign="center">
                  <StatLabel><Icon as={FiTruck} /> Ship</StatLabel>
                  <StatNumber fontSize="md">2-3 days</StatNumber>
                </Stat>
              </Grid>

              {/* Nutrition Info */}
              <Box w="full" p={4} bg="gray.50" borderRadius="md">
                <Heading size="sm" mb={3}>Nutrition Facts (per serving)</Heading>
                <Grid templateColumns="repeat(3, 1fr)" gap={3}>
                  <Box>
                    <Text fontWeight="medium">Calories</Text>
                    <Text>{product.nutrition.calories}</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Protein</Text>
                    <Text color="green.600">{product.nutrition.protein}g</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Carbs</Text>
                    <Text>{product.nutrition.carbs}g</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Fat</Text>
                    <Text>{product.nutrition.fat}g</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Fiber</Text>
                    <Text>{product.nutrition.fiber}g</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Sugar</Text>
                    <Text>{product.nutrition.sugar}g</Text>
                  </Box>
                  <Box>
                    <Text fontWeight="medium">Sodium</Text>
                    <Text>{product.nutrition.sodium}mg</Text>
                  </Box>
                </Grid>
                <Divider my={3} />
                <Text fontSize="sm" color="gray.500">
                  * Percent Daily Values are based on a 2,000 calorie diet.
                </Text>
              </Box>

              {/* Tags */}
              <Wrap spacing={2}>
                {product.tags.map(tag => (
                  <WrapItem key={tag}>
                    <Badge variant="subtle" colorScheme="brand">
                      {tag.replace('-', ' ')}
                    </Badge>
                  </WrapItem>
                ))}
                {product.isOrganic && (
                  <WrapItem>
                    <Badge colorScheme="green">Certified Organic</Badge>
                  </WrapItem>
                )}
                {product.isVegan && (
                  <WrapItem>
                    <Badge colorScheme="teal">Vegan</Badge>
                  </WrapItem>
                )}
                {product.isGlutenFree && (
                  <WrapItem>
                    <Badge colorScheme="purple">Gluten-Free</Badge>
                  </WrapItem>
                )}
              </Wrap>

              {/* Allergens */}
              {product.allergens.length > 0 && (
                <Box w="full">
                  <Text fontWeight="medium" color="red.500" mb={1}>
                    Contains: {product.allergens.join(', ')}
                  </Text>
                </Box>
              )}

              {/* Ingredients */}
              <Box w="full">
                <Heading size="sm">Ingredients</Heading>
                <Text fontSize="sm" color="gray.600">
                  {product.ingredients.join(', ')}
                </Text>
              </Box>

              {/* Add to cart */}
              <Flex w="full" gap={4} align="center">
                <NumberInput
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(_, val) => setQuantity(Math.min(val, product.stock))}
                  w="100px"
                >
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>

                <Button
                  size="lg"
                  colorScheme="brand"
                  flex={1}
                  leftIcon={<FiShoppingCart />}
                  onClick={handleAddToCart}
                  isDisabled={product.stock === 0}
                >
                  {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                </Button>

                <IconButton
                  aria-label="Add to wishlist"
                  icon={<FiHeart />}
                  variant="outline"
                  colorScheme="red"
                  size="lg"
                />
                <IconButton
                  aria-label="Share"
                  icon={<FiShare2 />}
                  variant="outline"
                  colorScheme="gray"
                  size="lg"
                />
              </Flex>

              <Text fontSize="sm" color="gray.500">
                {product.stock > 0 ? `${product.stock} left in stock` : 'Out of stock'}
              </Text>

              {/* Health Goals */}
              <Box w="full">
                <Heading size="sm" mb={2}>Suitable for:</Heading>
                <Wrap spacing={2}>
                  {product.healthGoal.map(goal => {
                    const goalInfo = healthGoals.find(g => g.id === goal);
                    return (
                      <WrapItem key={goal}>
                        <Badge colorScheme={goalInfo?.color || 'gray'} variant="outline">
                          {goalInfo?.name || goal}
                        </Badge>
                      </WrapItem>
                    );
                  })}
                </Wrap>
              </Box>
            </VStack>
          </GridItem>
        </Grid>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <Box mt={16}>
            <Heading size="md" mb={6}>Similar Products</Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </SimpleGrid>
          </Box>
        )}

        {/* Frequently Bought Together */}
        {frequentlyBought.length > 0 && (
          <Box mt={16} p={6} bg="brand.50" borderRadius="lg">
            <Heading size="md" mb={4}>Frequently Bought Together</Heading>
            <HStack spacing={4} wrap="wrap">
              <Box>
                <Text fontWeight="bold" mb={2}>{product.name}</Text>
                <Badge colorScheme="brand">Main Item</Badge>
              </Box>
              {frequentlyBought.map(p => (
                <Box key={p.id}>
                  <Text fontWeight="medium">+ {p.name}</Text>
                  <Text fontSize="sm" color="gray.500">+${p.price.toFixed(2)}</Text>
                </Box>
              ))}
            </HStack>
            <Button mt={4} colorScheme="brand" size="sm">
              Add All to Cart
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProductDetail;
