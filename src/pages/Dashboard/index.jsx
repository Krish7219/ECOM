import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Icon,
  Heading,
  Grid,
  GridItem,
  Card,
  CardBody,
  Badge,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Progress,
  Wrap,
  WrapItem,
  Tooltip,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Select,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Checkbox,
  Alert,
  AlertIcon,
  useColorModeValue,
  Image,
  Flex,
  Divider
} from '@chakra-ui/react';
import { FiTrendingUp, FiHeart, FiClock, FiTarget, FiAward, FiRepeat, FiCalendar, FiCheck } from 'react-icons/fi';
import { Link as RouterLink } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import { useAuth } from '../../context/auth';
import { useUser } from '../../context/user';
import { healthGoals, mockProducts } from '../../data/mockData';

const Dashboard = () => {
  const { user, addLoyaltyPoints } = useAuth();
  const { orders, weeklyHealthReport, recommendations, completeOnboarding, getRecommendedMeals } = useUser();

  const [showOnboarding, setShowOnboarding] = useState(!useUser().onboardingComplete);
  const [goalForm, setGoalForm] = useState({ healthGoal: user?.healthGoal || 'maintenance', dailyCalorieTarget: user?.dailyCalorieTarget || 2000, dietaryPreferences: user?.dietaryPreferences || [] });
  const [justEarned, setJustEarned] = useState(null);

  const bgColor = useColorModeValue('white', 'gray.800');
  const accentColor = useColorModeValue('brand.50', 'brand.900');

  const handleCompleteOnboarding = (data) => {
    completeOnboarding(data);
    setShowOnboarding(false);
    // Bonus points for completing onboarding
    addLoyaltyPoints(50);
    setJustEarned(50);
    setTimeout(() => setJustEarned(null), 3000);
  };

  const recommendedMeals = getRecommendedMeals();
  const regularProducts = recommendations.filter(p => !p.isSubscription).slice(0, 4);
  const subscriptionProducts = recommendations.filter(p => p.isSubscription);
  const repeatOrders = weeklyHealthReport?.topPurchasedItems?.slice(0, 3) || [];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FiTrendingUp },
    { id: 'profile', label: 'Profile & Goals', icon: FiTarget },
    { id: 'loyalty', label: 'Loyalty', icon: FiAward },
    { id: 'orders', label: 'My Orders', icon: FiClock }
  ];

  return (
    <Box py={8}>
      <Box maxW="1400px" mx="auto" px={4}>
        {/* Points earned notification */}
        {justEarned && (
          <Alert status="success" borderRadius="md" mb={6}>
            <AlertIcon />
            +{justEarned} loyalty points added for onboarding!
          </Alert>
        )}

        <HStack justify="space-between" mb={6}>
          <VStack align="start" spacing={1}>
            <Heading size="lg">Welcome back, {user?.name?.split(' ')[0]}! 👋</Heading>
            <Text color="gray.500">
              Here's your personalized health dashboard
            </Text>
          </VStack>
          {user?.loyaltyPoints !== undefined && (
            <Card bg="yellow.50" borderColor="yellow.200">
              <CardBody py={3} px={4}>
                <HStack spacing={2}>
                  <Icon as={FiHeart} color="red.500" />
                  <Stat>
                    <StatLabel fontSize="xs" color="gray.600">Loyalty Points</StatLabel>
                    <StatNumber fontSize="xl" color="yellow.600">{user.loyaltyPoints}</StatNumber>
                  </Stat>
                </HStack>
              </CardBody>
            </Card>
          )}
        </HStack>

        <Tabs colorScheme="brand" variant="enclosed">
          <TabList mb={4}>
            {tabs.map(tab => (
              <Tab key={tab.id} leftIcon={<Icon as={tab.icon} />}>
                {tab.label}
              </Tab>
            ))}
          </TabList>

          <TabPanels>
            {/* Overview Panel */}
            <TabPanel px={0}>
              <Grid templateColumns={{ base: '1fr', lg: 'repeat(3, 1fr)' }} gap={6}>
                {/* Weekly Report */}
                <GridItem colSpan={{ base: 1, lg: 3 }}>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <Flex align="center" justify="space-between">
                          <HStack>
                            <Icon as={FiTarget} color="green.500" boxSize={6} />
                            <Heading size="md">Weekly Nutrition Report</Heading>
                          </HStack>
                          <Text fontSize="sm" color="gray.500">
                            {weeklyHealthReport?.weekStart || 'No data yet'} to {weeklyHealthReport?.weekEnd}
                          </Text>
                        </Flex>

                        {weeklyHealthReport ? (
                          <SimpleGrid columns={{ base: 1, md: 4 }} spacing={4}>
                            <VStack bg="blue.50" p={4} borderRadius="lg">
                              <Text fontSize="sm" color="blue.600">Orders This Week</Text>
                              <Text fontSize="2xl" fontWeight="bold">{weeklyHealthReport.totalOrders}</Text>
                            </VStack>
                            <VStack bg="green.50" p={4} borderRadius="lg">
                              <Text fontSize="sm" color="green.600">Total Calories</Text>
                              <Text fontSize="2xl" fontWeight="bold">{weeklyHealthReport.nutrition.calories.toLocaleString()}</Text>
                              <Text fontSize="xs" color="gray.500">{weeklyHealthReport.nutrition.avgDailyCalories} avg/day</Text>
                            </VStack>
                            <VStack bg="teal.50" p={4} borderRadius="lg">
                              <Text fontSize="sm" color="teal.600">Total Protein</Text>
                              <Text fontSize="2xl" fontWeight="bold">{weeklyHealthReport.nutrition.protein}g</Text>
                              <Text fontSize="xs" color="gray.500">{weeklyHealthReport.nutrition.avgDailyProtein}g avg/day</Text>
                            </VStack>
                            <VStack bg="purple.50" p={4} borderRadius="lg">
                              <Text fontSize="sm" color="purple.600">Goal Progress</Text>
                              <Text fontSize="2xl" fontWeight="bold">{weeklyHealthReport.healthGoalProgress.percentage}%</Text>
                              <Progress
                                value={weeklyHealthReport.healthGoalProgress.percentage}
                                size="sm"
                                colorScheme="purple"
                                borderRadius="full"
                              />
                            </VStack>
                          </SimpleGrid>
                        ) : (
                          <Box py={8} textAlign="center" bg="gray.50" borderRadius="md">
                            <Text color="gray.500">No orders yet. Start ordering to see your weekly report!</Text>
                          </Box>
                        )}

                        {/* Recommendations based on report */}
                        {weeklyHealthReport?.recommendations && (
                          <Box mt={4}>
                            <Text fontWeight="medium" mb={2}>Personalized Recommendations:</Text>
                            <Wrap spacing={2}>
                              {weeklyHealthReport.recommendations.map((rec, idx) => (
                                <WrapItem key={idx}>
                                  <Badge variant="outline" colorScheme="green">
                                    {rec}
                                  </Badge>
                                </WrapItem>
                              ))}
                            </Wrap>
                          </Box>
                        )}
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>

                {/* Recommended Meals */}
                <GridItem colSpan={{ base: 1, md: 2 }}>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200" h="full">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <HStack justify="space-between">
                          <HStack>
                            <Icon as={FiTrendingUp} color="brand.500" />
                            <Heading size="md">Recommended For You</Heading>
                          </HStack>
                          <Badge colorScheme="brand">AI-Powered</Badge>
                        </HStack>

                        <Text fontSize="sm" color="gray.500">
                          Based on your {user?.healthGoal?.replace('_', ' ')} goal and preferences
                        </Text>

                        {recommendedMeals.length > 0 ? (
                          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                            {recommendedMeals.map(product => (
                              <ProductCard key={product.id} product={product} />
                            ))}
                          </SimpleGrid>
                        ) : (
                          <VStack py={8} color="gray.500">
                            <Icon as={FiRepeat} boxSize={8} />
                            <Text>Complete your profile for personalized recommendations</Text>
                          </VStack>
                        )}
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>

                {/* Repeat Orders */}
                <GridItem colSpan={{ base: 1, md: 1 }}>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200" h="full">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <HStack>
                          <Icon as={FiRepeat} color="orange.500" />
                          <Heading size="md">You Might Like Again</Heading>
                        </HStack>

                        {repeatOrders.length > 0 ? (
                          <VStack spacing={3} align="stretch">
                            {repeatOrders.map(({ product, count }) => (
                              <HStack key={product.id} spacing={3}>
                                <Image
                                  src={product.image}
                                  alt={product.name}
                                  borderRadius="md"
                                  w="50px"
                                  h="50px"
                                  objectFit="cover"
                                />
                                <VStack align="start" spacing={0} flex={1}>
                                  <Text fontSize="sm" fontWeight="medium" noOfLines={1}>
                                    {product.name}
                                  </Text>
                                  <Text fontSize="xs" color="gray.500">
                                    Ordered {count} times
                                  </Text>
                                </VStack>
                                <Button
                                  size="xs"
                                  colorScheme="brand"
                                  onClick={() => {/* Add to cart logic */}}
                                >
                                  Reorder
                                </Button>
                              </HStack>
                            ))}
                          </VStack>
                        ) : (
                          <VStack py={4} color="gray.500">
                            <Icon as={FiClock} boxSize={6} />
                            <Text fontSize="sm">No repeat orders yet</Text>
                          </VStack>
                        )}
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>
              </Grid>
            </TabPanel>

            {/* Profile & Goals Panel */}
            <TabPanel px={0}>
              <Grid templateColumns={{ base: '1fr', lg: 'repeat(3, 1fr)' }} gap={6}>
                {/* Current Profile */}
                <GridItem colSpan={{ base: 1, lg: 2 }}>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                    <CardBody>
                      <VStack spacing={6} align="stretch">
                        <Flex align="center" gap={3}>
                          <Icon as={FiTarget} color="brand.500" boxSize={6} />
                          <Heading size="md">Health Profile</Heading>
                        </Flex>

                        <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
                          <Box>
                            <Text fontWeight="medium" mb={1}>Health Goal</Text>
                            <Badge colorScheme="brand" fontSize="lg">
                              {user?.healthGoal?.replace('_', ' ')}
                            </Badge>
                          </Box>
                          <Box>
                            <Text fontWeight="medium" mb={1}>Daily Calorie Target</Text>
                            <Text fontSize="lg">{user?.dailyCalorieTarget || 2000} kcal</Text>
                          </Box>
                          <Box>
                            <Text fontWeight="medium" mb={1}>Dietary Preferences</Text>
                            <Wrap spacing={2}>
                              {(user?.dietaryPreferences || ['none']).map(pref => (
                                <WrapItem key={pref}>
                                  <Badge variant="subtle" colorScheme="green">{pref}</Badge>
                                </WrapItem>
                              ))}
                            </Wrap>
                          </Box>
                          <Box>
                            <Text fontWeight="medium" mb={1}>Member Since</Text>
                            <Text>{new Date(user?.createdAt).toLocaleDateString()}</Text>
                          </Box>
                        </SimpleGrid>
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>

                {/* Quick Goal Update */}
                <GridItem colSpan={{ base: 1, lg: 1 }}>
                  <Card bg={accentColor} borderWidth="1px" borderColor="brand.200">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <Heading size="md">Update Goals</Heading>
                        <Text fontSize="sm">Change your health goals to get new recommendations</Text>
                        <Button
                          colorScheme="brand"
                          leftIcon={<FiTarget />}
                          onClick={() => setShowOnboarding(true)}
                        >
                          Edit Profile
                        </Button>
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>
              </Grid>
            </TabPanel>

            {/* Loyalty Panel */}
            <TabPanel px={0}>
              <Grid templateColumns={{ base: '1fr', lg: 'repeat(2, 1fr)' }} gap={6}>
                <GridItem>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                    <CardBody>
                      <VStack spacing={6} align="stretch">
                        <HStack>
                          <Icon as={FiAward} color="yellow.500" boxSize={8} />
                          <VStack align="start" spacing={0}>
                            <Heading size="md">Loyalty Points</Heading>
                            <Text color="gray.500">Current Balance</Text>
                          </VStack>
                        </HStack>

                        <HStack justify="center" py={8}>
                          <Text fontSize="6xl" fontWeight="bold" color="yellow.500">
                            {user?.loyaltyPoints || 0}
                          </Text>
                        </HStack>

                        <Divider />

                        <VStack align="start" spacing={2}>
                          <Text fontWeight="medium">How to earn points:</Text>
                          <HStack spacing={2}>
                            <Icon as={FiCheck} color="green.500" />
                            <Text fontSize="sm">1 point per $1 spent</Text>
                          </HStack>
                          <HStack spacing={2}>
                            <Icon as={FiCheck} color="green.500" />
                            <Text fontSize="sm">50 points for completing onboarding</Text>
                          </HStack>
                          <HStack spacing={2}>
                            <Icon as={FiCheck} color="green.500" />
                            <Text fontSize="sm">Referral bonuses</Text>
                          </HStack>
                        </VStack>

                        <Button colorScheme="yellow">Redeem Points</Button>
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>

                <GridItem>
                  <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <Heading size="md">Point History</Heading>
                        <VStack spacing={2}>
                          {orders.map(order => (
                            <HStack key={order.id} justify="space-between">
                              <Text fontSize="sm">{order.id}</Text>
                              <Text fontSize="sm" color="green.600">+{Math.floor(order.total)} pts</Text>
                            </HStack>
                          ))}
                          <HStack justify="space-between">
                            <Text fontSize="sm">Onboarding Bonus</Text>
                            <Text fontSize="sm" color="green.600">+50 pts</Text>
                          </HStack>
                        </VStack>
                      </VStack>
                    </CardBody>
                  </Card>
                </GridItem>
              </Grid>
            </TabPanel>

            {/* Orders Panel */}
            <TabPanel px={0}>
              <Card bg={bgColor} borderWidth="1px" borderColor="gray.200">
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Heading size="md">Order History</Heading>

                    {orders.length === 0 ? (
                      <VStack py={12}>
                        <Icon as={FiClock} boxSize={10} color="gray.300" />
                        <Text color="gray.500">No orders yet</Text>
                        <Button as={RouterLink} to="/products" colorScheme="brand" mt={2}>
                          Start Shopping
                        </Button>
                      </VStack>
                    ) : (
                      orders.map(order => (
                        <Box
                          key={order.id}
                          p={4}
                          bg="gray.50"
                          borderRadius="md"
                          borderLeft="4px solid"
                          borderColor={
                            order.status === 'delivered' ? 'green.400' :
                            order.status === 'shipped' ? 'blue.400' : 'yellow.400'
                          }
                        >
                          <Flex justify="space-between" align="start" mb={2}>
                            <VStack align="start" spacing={1}>
                              <Text fontWeight="bold">{order.id}</Text>
                              <Text fontSize="sm" color="gray.500">
                                {new Date(order.createdAt).toLocaleDateString()}
                              </Text>
                            </VStack>
                            <Badge
                              colorScheme={
                                order.status === 'delivered' ? 'green' :
                                order.status === 'shipped' ? 'blue' : 'yellow'
                              }
                            >
                              {order.status}
                            </Badge>
                          </Flex>

                          <Divider mb={2} />

                          <VStack align="start" spacing={2}>
                            {order.items.map((item, idx) => {
                              const product = mockProducts.find(p => p.id === item.productId);
                              return (
                                <HStack key={idx} justify="space-between">
                                  <HStack spacing={2}>
                                    <Image
                                      src={product?.image}
                                      alt={product?.name}
                                      borderRadius="sm"
                                      w="40px"
                                      h="40px"
                                      objectFit="cover"
                                    />
                                    <VStack align="start" spacing={0}>
                                      <Text fontSize="sm" fontWeight="medium">
                                        {product?.name}
                                      </Text>
                                      <Text fontSize="xs" color="gray.500">
                                        Qty: {item.quantity} | ${item.price.toFixed(2)} each
                                      </Text>
                                    </VStack>
                                  </HStack>
                                  <Text fontSize="sm">${(item.price * item.quantity).toFixed(2)}</Text>
                                </HStack>
                              );
                            })}
                          </VStack>

                          <Flex justify="space-between" align="center" mt={3}>
                            <Text fontWeight="bold">Total: ${order.total.toFixed(2)}</Text>
                            {order.status === 'delivered' && (
                              <Button size="sm" variant="outline" colorScheme="brand">
                                Reorder
                              </Button>
                            )}
                          </Flex>
                        </Box>
                      ))
                    )}
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>
          </TabPanels>
        </Tabs>

        {/* Onboarding Modal */}
        <Modal isOpen={showOnboarding} onClose={() => {}} isCentered size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Complete Your Profile</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Text>Help us personalize your recommendations by completing your health profile.</Text>

                <FormControl>
                  <FormLabel>Primary Health Goal</FormLabel>
                  <Select
                    value={goalForm.healthGoal}
                    onChange={(e) => setGoalForm(prev => ({ ...prev, healthGoal: e.target.value }))}
                  >
                    {healthGoals.map(goal => (
                      <option key={goal.id} value={goal.id}>{goal.name}</option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl>
                  <FormLabel>Daily Calorie Target</FormLabel>
                  <NumberInput
                    value={goalForm.dailyCalorieTarget}
                    onChange={(_, val) => setGoalForm(prev => ({ ...prev, dailyCalorieTarget: val }))}
                    min={1200}
                    max={5000}
                  >
                    <NumberInputField />
                    <NumberInputStepper>
                      <NumberIncrementStepper />
                      <NumberDecrementStepper />
                    </NumberInputStepper>
                  </NumberInput>
                </FormControl>

                <FormControl>
                  <FormLabel>Dietary Preferences</FormLabel>
                  <Wrap spacing={2}>
                    {['vegetarian', 'vegan', 'keto', 'high-protein', 'low-carb', 'gluten-free', 'organic'].map(pref => (
                      <WrapItem key={pref}>
                        <Checkbox
                          isChecked={goalForm.dietaryPreferences.includes(pref)}
                          onChange={(e) => {
                            setGoalForm(prev => ({
                              ...prev,
                              dietaryPreferences: e.target.checked
                                ? [...prev.dietaryPreferences, pref]
                                : prev.dietaryPreferences.filter(p => p !== pref)
                            }));
                          }}
                          colorScheme="brand"
                        >
                          {pref}
                        </Checkbox>
                      </WrapItem>
                    ))}
                  </Wrap>
                </FormControl>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button colorScheme="brand" onClick={() => handleCompleteOnboarding(goalForm)}>
                Complete Profile
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Box>
    </Box>
  );
};

export default Dashboard;
