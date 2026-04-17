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
  Tooltip,
  Wrap,
  WrapItem,
  Flex,
  Alert,
  AlertIcon,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Divider,
  useColorModeValue,
  SimpleGrid,
  Progress,
  Image
} from '@chakra-ui/react';
import { FiCalendar, FiPackage, FiStar, FiHeart, FiCheck, FiAlertCircle, FiClock } from 'react-icons/fi';
import { useUser } from '../../context/user';
import { useAuth } from '../../context/auth';
import ProductCard from '../../components/ProductCard';
import { mockProducts } from '../../data/mockData';

const Subscription = () => {
  const { user, updateUser } = useAuth();
  const { addSubscriptionPlan, cancelSubscription } = useUser();

  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [frequency, setFrequency] = useState('weekly');

  const subscriptionPlans = mockProducts.filter(p => p.subscriptionPlan);

  const currentSubscriptions = user?.subscriptionPlans?.filter(p => p.status === 'active') || [];

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const confirmSubscription = () => {
    addSubscriptionPlan({ ...selectedPlan, frequency, startDate: new Date() });
    setShowModal(false);
  };

  const handleCancel = (planId) => {
    if (confirm('Are you sure you want to cancel this subscription?')) {
      cancelSubscription(planId);
    }
  };

  const savings = (original, current) => Math.round((1 - current / original) * 100);

  const bgColor = useColorModeValue('white', 'gray.800');
  const accentColor = useColorModeValue('brand.50', 'brand.900');

  return (
    <Box py={8}>
      <Box maxW="1400px" mx="auto" px={4}>
        {/* Header */}
        <VStack spacing={3} mb={8} textAlign="center">
          <Badge colorScheme="brand" fontSize="md" px={3} py={1}>
            <Icon as={FiCalendar} mr={1} />
            SUBSCRIPTION PLANS
          </Badge>
          <Heading size="2xl">Never Run Out of Your Favorites</Heading>
          <Text maxW="600px" color="gray.500">
            Subscribe to weekly meal plans and save up to 20%. Cancel anytime.
          </Text>
        </VStack>

        {/* Active Subscriptions */}
        {currentSubscriptions.length > 0 && (
          <Box mb={12}>
            <HStack mb={6}>
              <Icon as={FiPackage} color="green.500" />
              <Heading size="lg">Your Active Subscriptions</Heading>
            </HStack>

            <Grid templateColumns={{ base: '1fr', lg: 'repeat(auto-fit, minmax(300px, 1fr))' }} gap={6}>
              {currentSubscriptions.map(sub => {
                const product = mockProducts.find(p => p.id === sub.id);
                if (!product) return null;

                return (
                  <Card key={sub.id} bg={bgColor} borderWidth="2px" borderColor="green.300">
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <Flex justify="space-between" align="start">
                          <HStack spacing={3}>
                            <Image
                              src={product.image}
                              alt={product.name}
                              borderRadius="md"
                              w="60px"
                              h="60px"
                              objectFit="cover"
                            />
                            <Box>
                              <Heading size="md">{product.name}</Heading>
                              <Text fontSize="sm" color="gray.500">
                                {sub.frequency || 'Weekly'} delivery
                              </Text>
                            </Box>
                          </HStack>
                          <Badge colorScheme="green">Active</Badge>
                        </Flex>

                        <Box>
                          <Text fontWeight="bold" color="brand.600">
                            ${product.price.toFixed(2)} / week
                          </Text>
                          <Text fontSize="sm" color="gray.500">
                            Save {savings(product.originalPrice, product.price)}% vs individual orders
                          </Text>
                        </Box>

                        <Progress
                          value={75}
                          size="sm"
                          colorScheme="green"
                          hasStripe
                          isAnimated
                        />
                        <Text fontSize="xs" color="gray.500">
                          Next delivery: {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                        </Text>

                        <Divider />

                        <HStack justify="space-between">
                          <Button
                            size="sm"
                            variant="outline"
                            colorScheme="red"
                            onClick={() => handleCancel(sub.id)}
                          >
                            Cancel Subscription
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            colorScheme="brand"
                          >
                            Edit Plan
                          </Button>
                        </HStack>
                      </VStack>
                    </CardBody>
                  </Card>
                );
              })}
            </Grid>
          </Box>
        )}

        {/* Available Plans */}
        <HStack mb={{ base: 4, md: 6 }}>
          <Icon as={FiStar} color="brand.500" />
          <Heading size="lg">Available Meal Plans</Heading>
        </HStack>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
          {/* Weight Loss Plan */}
          {subscriptionPlans
            .filter(p => p.healthGoal.includes('weight_loss'))
            .map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                savings={savings(plan.originalPrice, plan.price)}
                onSubscribe={() => handleSubscribe(plan)}
                isSubscribed={currentSubscriptions.some(s => s.id === plan.id)}
                onCancel={() => handleCancel(plan.id)}
              />
            ))}

          {/* Muscle Gain Plans */}
          {subscriptionPlans
            .filter(p => p.healthGoal.includes('muscle_gain'))
            .map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                savings={savings(plan.originalPrice, plan.price)}
                onSubscribe={() => handleSubscribe(plan)}
                isSubscribed={currentSubscriptions.some(s => s.id === plan.id)}
                onCancel={() => handleCancel(plan.id)}
              />
            ))}

          {/* Snap */}
          {subscriptionPlans
            .filter(p => !p.healthGoal.includes('weight_loss') && !p.healthGoal.includes('muscle_gain'))
            .map(plan => (
              <PlanCard
                key={plan.id}
                plan={plan}
                savings={savings(plan.originalPrice, plan.price)}
                onSubscribe={() => handleSubscribe(plan)}
                isSubscribed={currentSubscriptions.some(s => s.id === plan.id)}
                onCancel={() => handleCancel(plan.id)}
              />
            ))}
        </SimpleGrid>

        {/* Why Subscribe? */}
        <Box mt={16} bg="gray.50" borderRadius="xl" p={8}>
          <VStack spacing={8}>
            <Heading size="md" textAlign="center">Why Subscribe?</Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
              <VStack spacing={2}>
                <Icon as={FiHeart} boxSize={10} color="red.500" />
                <Heading size="sm">Save Money</Heading>
                <Text textAlign="center" fontSize="sm" color="gray.600">
                  Up to 20% discount on subscription plans
                </Text>
              </VStack>
              <VStack spacing={2}>
                <Icon as={FiClock} boxSize={10} color="brand.500" />
                <Heading size="sm">Save Time</Heading>
                <Text textAlign="center" fontSize="sm" color="gray.600">
                  No need to reorder - automatic weekly delivery
                </Text>
              </VStack>
              <VStack spacing={2}>
                <Icon as={FiCheck} boxSize={10} color="green.500" />
                <Heading size="sm">Flexible</Heading>
                <Text textAlign="center" fontSize="sm" color="gray.600">
                  Cancel or pause anytime. No commitments.
                </Text>
              </VStack>
            </SimpleGrid>
          </VStack>
        </Box>
      </Box>

      {/* Subscribe Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Subscribe to {selectedPlan?.name}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Box textAlign="center">
                <Text fontSize="3xl" fontWeight="bold" color="brand.600">
                  ${selectedPlan?.price.toFixed(2)}
                </Text>
                <Text color="gray.500">per week</Text>
                <Badge colorScheme="green" mt={2}>
                  Save {selectedPlan ? savings(selectedPlan.originalPrice, selectedPlan.price) : 0}%
                </Badge>
              </Box>

              <Divider />

              <FormControl>
                <FormLabel>Delivery Frequency</FormLabel>
                <HStack spacing={4}>
                  <Button
                    variant={frequency === 'weekly' ? 'solid' : 'outline'}
                    colorScheme="brand"
                    onClick={() => setFrequency('weekly')}
                  >
                    Weekly
                  </Button>
                  <Button
                    variant={frequency === 'biweekly' ? 'solid' : 'outline'}
                    colorScheme="brand"
                    onClick={() => setFrequency('biweekly')}
                  >
                    Bi-weekly
                  </Button>
                </HStack>
              </FormControl>

              <Box w="full" p={4} bg="gray.50" borderRadius="md">
                <Heading size="sm" mb={2}>What's included:</Heading>
                <VStack align="start" spacing={1}>
                  <HStack><Icon as={FiCheck} color="green.500" /><Text>{selectedPlan?.servings} servings per delivery</Text></HStack>
                  <HStack><Icon as={FiCheck} color="green.500" /><Text>Free delivery</Text></HStack>
                  <HStack><Icon as={FiCheck} color="green.500" /><Text>Cancel anytime</Text></HStack>
                  <HStack><Icon as={FiCheck} color="green.500" /><Text>Earn double loyalty points on subscription orders</Text></HStack>
                </VStack>
              </Box>

              <Alert status="info" borderRadius="md">
                <AlertIcon />
                <Text fontSize="sm">
                  Your first delivery will arrive within 2-3 business days.
                </Text>
              </Alert>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button colorScheme="brand" onClick={confirmSubscription}>
              Start Subscription
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

const PlanCard = ({ plan, savings, onSubscribe, isSubscribed, onCancel }) => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const accentColor = useColorModeValue('brand.50', 'brand.900');

  return (
    <Card
      bg={bgColor}
      borderWidth="2px"
      borderColor={isSubscribed ? 'green.300' : 'brand.200'}
      position="relative"
      overflow="hidden"
      _hover={{ shadow: 'lg', transform: 'translateY(-4px)' }}
      transition="all 0.2s"
    >
      {isSubscribed && (
        <Badge
          position="absolute"
          top={0}
          right={0}
          colorScheme="green"
          borderTopRightRadius="0"
          borderBottomLeftRadius="full"
          px={3}
        >
          Active Plan
        </Badge>
      )}

      <CardBody>
        <VStack spacing={4} align="stretch">
          <Flex justify="space-between" align="start">
            <VStack align="start" spacing={1}>
              <Heading size="lg">{plan.name}</Heading>
              <Text fontSize="sm" color="gray.500">{plan.description}</Text>
            </VStack>
            <Badge colorScheme={plan.healthGoal[0] === 'weight_loss' ? 'blue' : 'green'}>
              {plan.healthGoal[0]?.replace('_', ' ')}
            </Badge>
          </Flex>

          <Box textAlign="center" py={4} bg={accentColor} borderRadius="lg">
            <Text fontSize="3xl" fontWeight="bold" color="brand.600">
              ${plan.price.toFixed(2)}
            </Text>
            <Text fontSize="sm" color="gray.600">per meal</Text>
            <Text fontSize="xs" color="gray.500" textDecoration="line-through">
              ${plan.originalPrice.toFixed(2)} regular price
            </Text>
          </Box>

          <Divider />

          <VStack align="start" spacing={2}>
            <Heading size="sm">Nutrition Per Serving:</Heading>
            <HStack justify="space-between" w="full">
              <Text color="gray.500">Calories</Text>
              <Text>{plan.nutrition.calories}</Text>
            </HStack>
            <HStack justify="space-between" w="full">
              <Text color="gray.500">Protein</Text>
              <Text color="green.600">{plan.nutrition.protein}g</Text>
            </HStack>
            <HStack justify="space-between" w="full">
              <Text color="gray.500">Carbs</Text>
              <Text>{plan.nutrition.carbs}g</Text>
            </HStack>
          </VStack>

          <Wrap spacing={2}>
            {plan.tags.slice(0, 3).map(tag => (
              <WrapItem key={tag}>
                <Badge variant="subtle" colorScheme="gray">
                  {tag.replace('-', ' ')}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>

          {isSubscribed ? (
            <HStack>
              <Button
                colorScheme="green"
                leftIcon={<FiCheck />}
                isDisabled
                w="full"
              >
                Subscribed
              </Button>
              <Button
                variant="outline"
                colorScheme="red"
                onClick={() => onCancel(plan.id)}
              >
                Cancel
              </Button>
            </HStack>
          ) : (
            <Button
              colorScheme="brand"
              leftIcon={<FiCalendar />}
              onClick={onSubscribe}
              w="full"
            >
              Subscribe & Save {savings}%
            </Button>
          )}

          <Text fontSize="xs" color="gray.500" textAlign="center">
            {plan.shelfLife} shelf life
          </Text>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default Subscription;
