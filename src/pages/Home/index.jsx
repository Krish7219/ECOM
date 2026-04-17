import React from 'react';
import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Badge,
  Heading,
  Grid,
  GridItem,
  useColorModeValue,
  SimpleGrid,
  Image,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Link as ChakraLink
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiHeart, FiClock, FiChevronRight, FiStar } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard';
import { mockProducts, healthGoals, mockVendors } from '../../data/mockData';
import { useAuth } from '../../context/auth';
import { useUser } from '../../context/user';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { recommendations, onboardingComplete } = useUser();

  // Dynamic colors based on theme
  const heroOverlay = useColorModeValue('rgba(0,0,0,0.5)', 'rgba(0,0,0,0.7)');

  // Get trending products (high trend score)
  const trendingProducts = [...mockProducts]
    .filter(p => p.isPopular)
    .sort((a, b) => b.trendScore - a.trendScore)
    .slice(0, 4);

  // Get featured products
  const featuredProducts = mockProducts
    .filter(p => p.isFeatured)
    .slice(0, 6);

  // Demand-driven recommendations (simulate based on current time/season)
  const getDemandBasedProducts = () => {
    const currentMonth = new Date().getMonth();
    // Summer demand
    if (currentMonth >= 5 && currentMonth <= 8) {
      return mockProducts
        .filter(p => p.tags.includes('refreshing') || p.category === 'beverages')
        .slice(0, 4);
    }
    // Default trending
    return trendingProducts;
  };

  const demandProducts = getDemandBasedProducts();

  // Get vendor insights
  const topVendors = mockVendors
    .filter(v => v.isFeatured)
    .sort((a, b) => b.totalOrders - a.totalOrders)
    .slice(0, 3);

  const getGoalIcon = (goalId) => {
    switch(goalId) {
      case 'weight_loss': return '⚖️';
      case 'muscle_gain': return '💪';
      case 'maintenance': return '🌟';
      case 'keto': return '🥑';
      case 'detox': return '🍃';
      default: return '🍽️';
    }
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        position="relative"
        h={{ base: '90vh', md: '80vh' }}
        bgImage="url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1920&h=1080&fit=crop')"
        bgSize="cover"
        bgPosition="center"
        bgAttachment="fixed"
      >
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          bg={heroOverlay}
        />
        <Flex
          position="relative"
          h="full"
          maxW="1400px"
          mx="auto"
          align="center"
          px={6}
          gap={12}
        >
          <VStack align="start" spacing={6} maxW="700px">
            <Badge colorScheme="accent" fontSize="md" px={3} py={1}>
              🚀 New: Subscription Meal Plans Available
            </Badge>
            <Heading
              fontSize={{ base: '3xl', md: '5xl' }}
              fontWeight="extrabold"
              color="white"
              lineHeight="tight"
            >
              Nutritious Meals{' '}
              <Text
                as="span"
                bgGradient="linear(to-r, brand.300, accent.300)"
                bgClip="text"
              >
                Delivered
              </Text>{' '}
              Daily
            </Heading>
            <Text fontSize={{ base: 'md', md: 'xl' }} color="gray.100" maxW="600px">
              Eat healthy without the hassle. Chef-prepared meals with full nutrition transparency,
              tailored to your health goals.
            </Text>
            <HStack spacing={4}>
              <Button
                size="lg"
                colorScheme="brand"
                rightIcon={<FiArrowRight />}
                onClick={() => navigate('/register')}
              >
                Get Started
              </Button>
              <Button
                size="lg"
                variant="outline"
                colorScheme="whiteAlpha"
                borderColor="white"
                color="white"
                _hover={{ bg: 'whiteAlpha.200' }}
                onClick={() => navigate('/products')}
              >
                Browse Menu
              </Button>
            </HStack>
          </VStack>
        </Flex>
      </Box>

      {/* Health Goals Section */}
      <Box py={16} bg="white" borderBottom="1px solid" borderColor="gray.200">
        <Box maxW="1400px" mx="auto" px={6}>
          <VStack spacing={8}>
            <Box textAlign="center" maxW="700px">
              <Badge colorScheme="brand" fontSize="sm" mb={2}>
                PERSONALIZED NUTRITION
              </Badge>
              <Heading fontSize="3xl" fontWeight="bold" mb={3}>
                Meals Tailored to Your Goals
              </Heading>
              <Text color="gray.600" fontSize="lg">
                Whether you're trying to lose weight, build muscle, or maintain a healthy lifestyle,
                we have the perfect meal plan for you.
              </Text>
            </Box>

            <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} spacing={4} w="full">
              {healthGoals.map(goal => (
                <Box
                  key={goal.id}
                  p={6}
                  bg="gray.50"
                  borderRadius="xl"
                  borderWidth="2px"
                  borderColor="transparent"
                  _hover={{ borderColor: 'brand.300', bg: 'brand.50', transform: 'translateY(-4px)' }}
                  transition="all 0.2s"
                  cursor="pointer"
                  onClick={() => navigate(`/products?goal=${goal.id}`)}
                >
                  <VStack spacing={3}>
                    <Text fontSize="4xl">{getGoalIcon(goal.id)}</Text>
                    <Heading fontSize="lg">{goal.name}</Heading>
                    <Text fontSize="sm" textAlign="center" color="gray.600">
                      {goal.description}
                    </Text>
                    <Button
                      mt={2}
                      size="sm"
                      variant="ghost"
                      colorScheme="brand"
                      rightIcon={<FiChevronRight />}
                    >
                      Explore
                    </Button>
                  </VStack>
                </Box>
              ))}
            </SimpleGrid>
          </VStack>
        </Box>
      </Box>

      {/* Onboarding Banner for new users */}
      {isAuthenticated && !onboardingComplete && (
        <Box bg="brand.50" py={6}>
          <Flex maxW="1400px" mx="auto" px={6} align="center" justify="space-between">
            <VStack align="start" spacing={1}>
              <Text fontWeight="bold" color="brand.700">
                🎯 Complete Your Profile
              </Text>
              <Text fontSize="sm" color="brand.600">
                Tell us about your health goals to get personalized recommendations.
              </Text>
            </VStack>
            <Button
              as={RouterLink}
              to="/dashboard?tab=profile"
              colorScheme="brand"
              rightIcon={<FiArrowRight />}
            >
              Complete Profile
            </Button>
          </Flex>
        </Box>
      )}

      {/* Featured Products */}
      <Box py={16}>
        <Box maxW="1400px" mx="auto" px={6}>
          <Flex justify="space-between" align="center" mb={8}>
            <VStack align="start" spacing={2}>
              <Badge colorScheme="brand">FEATURED</Badge>
              <Heading fontSize="2xl" fontWeight="bold">
                Chef's Top Picks
              </Heading>
              <Text color="gray.500">
                Our most popular meals chosen by nutritionists
              </Text>
            </VStack>
            <Button
              as={RouterLink}
              to="/products?sort=popular"
              variant="outline"
              colorScheme="brand"
              rightIcon={<FiArrowRight />}
            >
              View All
            </Button>
          </Flex>

          <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={6}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      {/* Demand-Based Trending Section */}
      <Box py={16} bg="gray.50">
        <Box maxW="1400px" mx="auto" px={6}>
          <Flex justify="space-between" align="center" mb={8}>
            <VStack align="start" spacing={2}>
              <Badge colorScheme="accent" display="flex" alignItems="center" gap={2}>
                <Icon as={FiTrendingUp} />
                TRENDING NOW
              </Badge>
              <Heading fontSize="2xl" fontWeight="bold">
                What People Are Eating This Week
              </Heading>
              <Text color="gray.500">
                Real-time demand-based recommendations
              </Text>
            </VStack>
            <Button
              as={RouterLink}
              to="/products?sort=trending"
              variant="outline"
              colorScheme="accent"
              rightIcon={<FiArrowRight />}
            >
              View Trending
            </Button>
          </Flex>

          <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={6}>
            {demandProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </SimpleGrid>
        </Box>
      </Box>

      {/* Vendor Insights Preview */}
      <Box py={16}>
        <Box maxW="1400px" mx="auto" px={6}>
          <VStack spacing={8}>
            <Box textAlign="center">
              <Badge colorScheme="purple" mb={2}>VENDOR INSIGHTS</Badge>
              <Heading fontSize="2xl" fontWeight="bold" mb={2}>
                Top Performing Vendors
              </Heading>
              <Text color="gray.500" maxW="700px" mx="auto">
                Discover which vendors are most trusted by our customers
              </Text>
            </Box>

            <Box
              display="grid"
              gridTemplateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
              gap={6}
              w="full"
            >
              {topVendors.map((vendor, index) => (
                <Flex
                  key={vendor.id}
                  direction="column"
                  p={6}
                  bg="white"
                  borderRadius="lg"
                  borderWidth="1px"
                  borderColor="gray.200"
                  position="relative"
                  overflow="hidden"
                >
                  {index === 0 && (
                    <Badge
                      position="absolute"
                      top={0}
                      right={0}
                      colorScheme="yellow"
                      borderRadius="0"
                      borderTopRightRadius="lg"
                      borderBottomLeftRadius="lg"
                      px={3}
                      py={1}
                    >
                      ⭐ #1 Vendor
                    </Badge>
                  )}
                  <VStack align="start" spacing={3}>
                    <Flex align="center" gap={2}>
                      <Box
                        w="10"
                        h="10"
                        borderRadius="full"
                        bgGradient="linear(to-r, purple.400, brand.400)"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontWeight="bold"
                        color="white"
                      >
                        {vendor.businessName.charAt(0)}
                      </Box>
                      <Box>
                        <Text fontWeight="bold">{vendor.businessName}</Text>
                        <HStack spacing={1}>
                          {[...Array(5)].map((_, i) => (
                            <Icon
                              key={i}
                              as={FiStar}
                              size={12}
                              color={i < Math.floor(vendor.rating) ? 'yellow.400' : 'gray.300'}
                            />
                          ))}
                          <Text fontSize="xs" color="gray.500">
                            {vendor.rating} ({vendor.totalOrders} orders)
                          </Text>
                        </HStack>
                      </Box>
                    </Flex>
                    <Text fontSize="sm" color="gray.600" noOfLines={2}>
                      {vendor.description}
                    </Text>
                    <Badge variant="outline" colorScheme="purple" fontSize="0.8em">
                      {vendor.categories.join(', ')}
                    </Badge>
                  </VStack>
                </Flex>
              ))}
            </Box>

            <Button
              as={RouterLink}
              to="/vendor-insights"
              variant="ghost"
              colorScheme="purple"
              mt={4}
            >
              View All Vendor Insights <FiChevronRight style={{ marginLeft: '8px' }} />
            </Button>
          </VStack>
        </Box>
      </Box>

      {/* CRM Preview - Loyalty & Reports */}
      {isAuthenticated && (
        <Box py={16} bg="brand.50">
          <Box maxW="1400px" mx="auto" px={6}>
            <VStack spacing={8}>
              <VStack spacing={4} textAlign="center">
                <Heading fontSize="2xl" fontWeight="bold">
                  Your Personal Health Dashboard
                </Heading>
                <Text color="gray.600" maxW="700px">
                  Track your nutrition, earn loyalty points, and get weekly health reports
                </Text>
              </VStack>

              <Grid
                templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }}
                gap={6}
                w="full"
              >
                {/* Loyalty Card */}
                <GridItem>
                  <Box p={6} bg="white" borderRadius="lg" shadow="md" borderLeft="4px solid" borderColor="yellow.400">
                    <Stat>
                      <StatLabel display="flex" alignItems="center" gap={2}>
                        <Icon as={FiHeart} color="red.400" />
                        Loyalty Points
                      </StatLabel>
                      <StatNumber fontSize="3xl" color="yellow.500">
                        {useUser().user?.loyaltyPoints || 0}
                      </StatNumber>
                      <StatHelpText>
                        Redeem for discounts on future orders
                      </StatHelpText>
                    </Stat>
                  </Box>
                </GridItem>

                {/* Weekly Report Card */}
                <GridItem>
                  <Box p={6} bg="white" borderRadius="lg" shadow="md" borderLeft="4px solid" borderColor="green.400">
                    <Stat>
                      <StatLabel display="flex" alignItems="center" gap={2}>
                        <Icon as={FiClock} color="green.400" />
                        Weekly Nutrition Report
                      </StatLabel>
                      <StatNumber fontSize="2xl">
                        Ready
                      </StatNumber>
                      <StatHelpText>
                        View your progress and get recommendations
                      </StatHelpText>
                    </Stat>
                  </Box>
                </GridItem>

                {/* Recommendations Card */}
                <GridItem>
                  <Box p={6} bg="white" borderRadius="lg" shadow="md" borderLeft="4px solid" borderColor="brand.400">
                    <Stat>
                      <StatLabel display="flex" alignItems="center" gap={2}>
                        <Icon as={FiTrendingUp} color="brand.400" />
                        Personalized for You
                      </StatLabel>
                      <StatNumber fontSize="2xl">
                        {recommendations.length}
                      </StatNumber>
                      <StatHelpText>
                        Meals matching your preferences
                      </StatHelpText>
                    </Stat>
                  </Box>
                </GridItem>
              </Grid>

              <Button
                as={RouterLink}
                to="/dashboard"
                colorScheme="brand"
                size="lg"
                rightIcon={<FiArrowRight />}
                mt={4}
              >
                View Full Dashboard
              </Button>
            </VStack>
          </Box>
        </Box>
      )}

      {/* CTA Section */}
      <Box py={16} bgGradient="linear(to-r, brand.600, brand.700)">
        <Flex maxW="1400px" mx="auto" px={6} direction={{ base: 'column', md: 'row' }} align="center" justify="space-between" gap={8}>
          <VStack align="start" spacing={4} color="white" flex={1}>
            <Heading fontSize="2xl" fontWeight="bold">
              Ready to Start Your Health Journey?
            </Heading>
            <Text fontSize="lg" opacity={0.9}>
              Join thousands of happy customers eating healthier with NutriCart.
              Start with 20% off your first order.
            </Text>
          </VStack>
          <HStack spacing={4}>
            <Button
              size="lg"
              colorScheme="whiteAlpha"
              variant="outline"
              borderColor="white"
              color="white"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
            <Button
              size="lg"
              bg="white"
              color="brand.700"
              _hover={{ bg: 'gray.100' }}
              onClick={() => navigate('/register')}
            >
              Create Free Account
            </Button>
          </HStack>
        </Flex>
      </Box>
    </Box>
  );
};

export default Home;
