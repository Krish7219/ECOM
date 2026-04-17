import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Heading,
  Card,
  CardBody,
  Grid,
  GridItem,
  Badge,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Progress,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Tooltip,
  SimpleGrid,
  Flex,
  Alert,
  AlertIcon,
  useColorModeValue,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Divider,
  Image
} from '@chakra-ui/react';
import { FiTrendingUp, FiStar, FiPackage, FiShoppingBag, FiDollarSign, FiBarChart2, FiAlertCircle, FiClock } from 'react-icons/fi';
import ProductCard from '../../components/ProductCard';
import { useDemand } from '../../context/demand';
import { mockVendors, mockProducts } from '../../data/mockData';

const VendorInsights = () => {
  const { trendingProducts, demandInsights, getDemandBasedRecommendations } = useDemand();

  const bgColor = useColorModeValue('white', 'gray.800');
  const accentColor = useColorModeValue('brand.50', 'brand.900');

  const tabs = [
    { id: 'trending', label: 'Trending Now', icon: FiTrendingUp },
    { id: 'vendors', label: 'Top Vendors', icon: FiStar },
    { id: 'demand', label: 'Market Demand', icon: FiBarChart2 },
    { id: 'insights', label: 'Vendor Insights', icon: FiShoppingBag }
  ];

  // Calculate top selling products
  const topSellers = [...mockProducts]
    .sort((a, b) => b.trendScore - a.trendScore)
    .slice(0, 10);

  // Calculate category demand
  const categoryDemand = mockProducts.map(p => ({
    category: p.category,
    trendScore: p.trendScore,
    count: mockProducts.filter(x => x.category === p.category).length,
    avgRating: mockProducts.filter(x => x.category === p.category).reduce((sum, x) => sum + x.rating, 0) / mockProducts.filter(x => x.category === p.category).length
  })).filter((v, i, arr) => arr.findIndex(x => x.category === v.category) === i)
    .sort((a, b) => b.trendScore - a.trendScore);

  return (
    <Box minH="100vh" bg="gray.50" py={8}>
      <Box maxW="1400px" mx="auto" px={4}>
        {/* Header */}
        <VStack spacing={3} mb={8} textAlign="center">
          <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
            <Icon as={FiBarChart2} mr={1} />
            SUPPLY CHAIN ANALYTICS
          </Badge>
          <Heading size="2xl">Vendor & Market Insights</Heading>
          <Text maxW="700px" color="gray.500">
            Real-time demand data, trending products, and vendor performance metrics
          </Text>
        </VStack>

        {/* Overall Stats */}
        <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={4} mb={8}>
          <StatCard
            label="Total Orders"
            value={demandInsights?.totalOrders || 0}
            icon={FiShoppingBag}
            color="blue"
          />
          <StatCard
            label="Total Revenue"
            value={`$${demandInsights?.totalRevenue?.toLocaleString() || 0}`}
            icon={FiDollarSign}
            color="green"
          />
          <StatCard
            label="Avg Order Value"
            value={`$${demandInsights?.averageOrderValue?.toFixed(2) || 0}`}
            icon={FiPackage}
            color="purple"
          />
          <StatCard
            label="Active Vendors"
            value={mockVendors.length}
            icon={FiStar}
            color="yellow"
          />
        </Grid>

        <Tabs colorScheme="brand" variant="enclosed">
          <TabList mb={6}>
            {tabs.map(tab => (
              <Tab key={tab.id} leftIcon={<Icon as={tab.icon} />}>
                {tab.label}
              </Tab>
            ))}
          </TabList>

          <TabPanels>
            {/* Trending Products */}
            <TabPanel px={0}>
              <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6}>
                {/* Top 10 Trending */}
                <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <HStack>
                        <Icon as={FiTrendingUp} color="red.500" />
                        <Heading size="md">Top Trending Products</Heading>
                      </HStack>

                      <Table variant="simple">
                        <Thead>
                          <Tr>
                            <Th>Rank</Th>
                            <Th>Product</Th>
                            <Th isNumeric>Trend Score</Th>
                            <Th isNumeric>Rating</Th>
                            <Th isNumeric>Reviews</Th>
                          </Tr>
                        </Thead>
                        <Tbody>
                          {topSellers.map((product, idx) => (
                            <Tr key={product.id}>
                              <Td>
                                <Badge
                                  colorScheme={idx < 3 ? 'yellow' : 'gray'}
                                  variant={idx < 3 ? 'solid' : 'subtle'}
                                >
                                  #{idx + 1}
                                </Badge>
                              </Td>
                              <Td>
                                <HStack spacing={3}>
                                  <Image
                                    src={product.image}
                                    alt={product.name}
                                    borderRadius="md"
                                    w="40px"
                                    h="40px"
                                    objectFit="cover"
                                  />
                                  <VStack align="start" spacing={0}>
                                    <Text fontWeight="medium" noOfLines={1} maxW="200px">
                                      {product.name}
                                    </Text>
                                    <Text fontSize="xs" color="gray.500">
                                      {product.category}
                                    </Text>
                                  </VStack>
                                </HStack>
                              </Td>
                              <Td isNumeric>
                                <Text fontWeight="bold" color="red.500">
                                  {product.trendScore}
                                </Text>
                              </Td>
                              <Td isNumeric>
                                <HStack spacing={1} justify="flex-end">
                                  <Icon as={FiStar} size={12} color="yellow.400" />
                                  <Text>{product.rating.toFixed(1)}</Text>
                                </HStack>
                              </Td>
                              <Td isNumeric>{product.reviewCount}</Td>
                            </Tr>
                          ))}
                        </Tbody>
                      </Table>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Insights */}
                <Card bg={accentColor} borderWidth="1px" borderColor="brand.200">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <Heading size="md">Demand Insights</Heading>
                      <Text fontSize="sm" color="gray.600">
                        Real-time analysis of customer purchasing patterns
                      </Text>

                      <Divider />

                      {demandInsights?.popularCategories?.map((cat, idx) => (
                        <VStack key={cat.category} align="start" spacing={2}>
                          <HStack justify="space-between" w="full">
                            <Text fontSize="sm" fontWeight="medium" textTransform="capitalize">
                              {cat.category}
                            </Text>
                            <Text fontSize="sm" fontWeight="bold">{cat.count} orders</Text>
                          </HStack>
                          <Progress
                            value={(cat.count / demandInsights.popularCategories[0].count) * 100}
                            size="sm"
                            colorScheme={idx === 0 ? 'red' : idx === 1 ? 'orange' : 'blue'}
                            borderRadius="full"
                          />
                        </VStack>
                      ))}

                      <Divider />

                      <VStack align="start" spacing={2}>
                        <Text fontWeight="medium"> Peak Ordering Times:</Text>
                        <HStack spacing={2}>
                          <Badge colorScheme="green">11am - 1pm</Badge>
                          <Badge colorScheme="blue">6pm - 8pm</Badge>
                        </HStack>
                        <Text fontSize="xs" color="gray.500">
                          Most orders placed during lunch & dinner planning hours
                        </Text>
                      </VStack>
                    </VStack>
                  </CardBody>
                </Card>
              </Grid>
            </TabPanel>

            {/* Top Vendors */}
            <TabPanel px={0}>
              <Grid templateColumns={{ base: '1fr', lg: 'repeat(3, 1fr)' }} gap={6}>
                {mockVendors
                  .sort((a, b) => b.totalOrders - a.totalOrders)
                  .slice(0, 3)
                  .map((vendor, idx) => {
                    const vendorProducts = mockProducts.filter(p => p.vendorId === vendor.id);
                    const avgRating = vendorProducts.reduce((sum, p) => sum + p.rating, 0) / vendorProducts.length;

                    return (
                      <Card key={vendor.id} bg={bgColor} borderWidth="1px" borderColor="gray.200">
                        <CardBody>
                          <VStack spacing={4} align="stretch">
                            <Flex justify="space-between" align="start">
                              <VStack align="start" spacing={2}>
                                <Heading size="md">{vendor.businessName}</Heading>
                                <Text fontSize="sm" color="gray.500">{vendor.description}</Text>
                              </VStack>
                              {idx === 0 && (
                                <Badge colorScheme="yellow">#1 Vendor</Badge>
                              )}
                            </Flex>

                            <Grid templateColumns="repeat(3, 1fr)" gap={4}>
                              <Stat textAlign="center">
                                <StatLabel fontSize="xs">Orders</StatLabel>
                                <StatNumber>{vendor.totalOrders}</StatNumber>
                              </Stat>
                              <Stat textAlign="center">
                                <StatLabel fontSize="xs">Rating</StatLabel>
                                <StatNumber>{vendor.rating}</StatNumber>
                              </Stat>
                              <Stat textAlign="center">
                                <StatLabel fontSize="xs">Products</StatLabel>
                                <StatNumber>{vendorProducts.length}</StatNumber>
                              </Stat>
                            </Grid>

                            <Box>
                              <Text fontSize="sm" fontWeight="medium" mb={2}>Top Products:</Text>
                              <VStack align="start" spacing={1}>
                                {vendorProducts
                                  .sort((a, b) => b.trendScore - a.trendScore)
                                  .slice(0, 3)
                                  .map(p => (
                                    <HStack key={p.id} spacing={2}>
                                      <Text fontSize="sm" noOfLines={1} maxW="200px">
                                        - {p.name}
                                      </Text>
                                      <Badge size="sm" colorScheme="green">
                                        {p.trendScore}
                                      </Badge>
                                    </HStack>
                                  ))}
                              </VStack>
                            </Box>

                            <Progress
                              value={(vendor.totalOrders / mockVendors[0].totalOrders) * 100}
                              size="sm"
                              colorScheme={idx === 0 ? 'yellow' : 'blue'}
                            />
                          </VStack>
                        </CardBody>
                      </Card>
                    );
                  })}
              </Grid>
            </TabPanel>

            {/* Market Demand */}
            <TabPanel px={0}>
              <VStack spacing={6}>
                <Card bg={bgColor} borderWidth="1px" borderColor="gray.200" w="full">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <HStack>
                        <Icon as={FiBarChart2} color="purple.500" />
                        <Heading size="md">Category Demand Analysis</Heading>
                      </HStack>

                      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={6}>
                        {categoryDemand.map(cat => (
                          <Box key={cat.category}>
                            <Flex justify="space-between" mb={2}>
                              <Text fontWeight="medium" textTransform="capitalize">
                                {cat.category}
                              </Text>
                              <Text fontSize="sm" color="gray.500">
                                {cat.count} products | Avg: {cat.avgRating.toFixed(1)}★
                              </Text>
                            </Flex>
                            <Progress
                              value={(cat.trendScore / categoryDemand[0].trendScore) * 100}
                              size="md"
                              colorScheme="purple"
                              borderRadius="full"
                            />
                          </Box>
                        ))}
                      </Grid>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Demand by Health Goal */}
                <Card bg={bgColor} borderWidth="1px" borderColor="gray.200" w="full">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <Heading size="md">Demand by Health Goal</Heading>
                      {['weight_loss', 'muscle_gain', 'maintenance', 'keto', 'detox'].map(goal => {
                        const goalProducts = mockProducts.filter(p => p.healthGoal.includes(goal));
                        const score = goalProducts.reduce((sum, p) => sum + p.trendScore, 0);

                        return (
                          <Box key={goal}>
                            <Flex justify="space-between" mb={2}>
                              <Text fontWeight="medium" textTransform="capitalize">
                                {goal.replace('_', ' ')}
                              </Text>
                              <Text fontSize="sm" color="gray.500">
                                {goalProducts.length} products | Score: {score}
                              </Text>
                            </Flex>
                            <Progress
                              value={(score / 5000) * 100}
                              size="md"
                              colorScheme={
                                goal === 'weight_loss' ? 'blue' :
                                goal === 'muscle_gain' ? 'green' :
                                goal === 'keto' ? 'purple' : 'orange'
                              }
                              borderRadius="full"
                            />
                          </Box>
                        );
                      })}
                    </VStack>
                  </CardBody>
                </Card>
              </VStack>
            </TabPanel>

            {/* Vendor Insights */}
            <TabPanel px={0}>
              <SimpleGrid columns={{ base: 1, lg: 2 }} gap={6}>
                {/* Vendor Performance */}
                <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <HStack>
                        <Icon as={FiShoppingBag} color="orange.500" />
                        <Heading size="md">Vendor Performance</Heading>
                      </HStack>

                      <Table variant="simple" size="sm">
                        <Thead>
                          <Tr>
                            <Th>Vendor</Th>
                            <Th isNumeric>Orders</Th>
                            <Th isNumeric>Rating</Th>
                            <Th isNumeric>Efficiency</Th>
                          </Tr>
                        </Thead>
                        <Tbody>
                          {mockVendors.map(vendor => {
                            const products = mockProducts.filter(p => p.vendorId === vendor.id);
                            const avgRating = products.reduce((sum, p) => sum + p.rating, 0) / products.length;
                            const efficiency = (vendor.totalOrders / products.length).toFixed(1);

                            return (
                              <Tr key={vendor.id}>
                                <Td>
                                  <HStack spacing={2}>
                                    <Box
                                      w="8"
                                      h="8"
                                      borderRadius="full"
                                      bg="brand.500"
                                      color="white"
                                      display="flex"
                                      alignItems="center"
                                      justifyContent="center"
                                      fontSize="xs"
                                    >
                                      {vendor.businessName.charAt(0)}
                                    </Box>
                                    <VStack align="start" spacing={0}>
                                      <Text fontWeight="medium">{vendor.businessName}</Text>
                                      <Text fontSize="xs" color="gray.500">
                                        {products.length} products
                                      </Text>
                                    </VStack>
                                  </HStack>
                                </Td>
                                <Td isNumeric>{vendor.totalOrders}</Td>
                                <Td isNumeric>
                                  <HStack spacing={1} justify="flex-end">
                                    <Icon as={FiStar} size={12} color="yellow.400" />
                                    <Text>{avgRating.toFixed(1)}</Text>
                                  </HStack>
                                </Td>
                                <Td isNumeric>
                                  <Text fontSize="sm">{efficiency}</Text>
                                </Td>
                              </Tr>
                            );
                          })}
                        </Tbody>
                      </Table>
                    </VStack>
                  </CardBody>
                </Card>

                {/* Recommendation Engine Insights */}
                <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <HStack>
                        <Icon as={FiTrendingUp} color="green.500" />
                        <Heading size="md">Recommendation Engine</Heading>
                      </HStack>

                      <VStack align="start" spacing={3}>
                        <Alert status="info" borderRadius="md">
                          <AlertIcon />
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="medium">Supply-Demand Match</Text>
                            <Text fontSize="sm">
                              Products with high demand and adequate stock are recommended first
                            </Text>
                          </VStack>
                        </Alert>

                        <Box>
                          <Text fontWeight="medium" mb={2}>Factors affecting recommendations:</Text>
                          <VStack align="start" spacing={2}>
                            <HStack>
                              <Badge colorScheme="red">40%</Badge>
                              <Text fontSize="sm">Trend Score (Popularity)</Text>
                            </HStack>
                            <HStack>
                              <Badge colorScheme="green">30%</Badge>
                              <Text fontSize="sm">User Health Goal Match</Text>
                            </HStack>
                            <HStack>
                              <Badge colorScheme="blue">20%</Badge>
                              <Text fontSize="sm">Dietary Preferences</Text>
                            </HStack>
                            <HStack>
                              <Badge colorScheme="purple">10%</Badge>
                              <Text fontSize="sm">Seasonal Demand</Text>
                            </HStack>
                          </VStack>
                        </Box>

                        <Divider />

                        <Box>
                          <Text fontWeight="medium" mb={2}>Dynamic Updates:</Text>
                          <HStack spacing={2}>
                            <Icon as={FiClock} size={14} color="orange.500" />
                            <Text fontSize="sm">
                              Recommendations update every 6 hours based on market demand
                            </Text>
                          </HStack>
                        </Box>
                      </VStack>
                    </VStack>
                  </CardBody>
                </Card>
              </SimpleGrid>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Box>
  );
};

const StatCard = ({ label, value, icon, color }) => {
  const bgColor = useColorModeValue('white', 'gray.800');

  return (
    <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
      <CardBody>
        <VStack spacing={2}>
          <HStack>
            <Icon as={icon} color={`${color}.500`} />
            <Text fontSize="sm" color="gray.500">{label}</Text>
          </HStack>
          <Stat>
            <StatNumber fontSize="xl">{value}</StatNumber>
          </Stat>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default VendorInsights;
