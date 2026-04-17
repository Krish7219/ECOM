import React, { useState } from 'react';
import {
  Box,
  Flex,
  Heading,
  Text,
  VStack,
  HStack,
  Input,
  Textarea,
  Button,
  Grid,
  GridItem,
  Icon,
  Card,
  CardBody,
  useColorModeValue,
  Alert,
  AlertIcon
} from '@chakra-ui/react';
import { FiTrendingUp, FiUsers, FiDollarSign, FiSend, FiStar } from 'react-icons/fi';

const DigitalMarketing = () => {
  const [formData, setFormData] = useState({ name: '', platform: '', handle: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const bgColor = useColorModeValue('white', 'gray.800');
  const accentBg = useColorModeValue('brand.50', 'brand.900');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', platform: '', handle: '', message: '' });
    // In a real application, you would POST this to a backend CRM
    setTimeout(() => setSubmitted(false), 5000); 
  };

  const benefits = [
    { icon: FiDollarSign, title: 'Generous Commissions', desc: 'Earn up to 15% on every referred subscription sale.' },
    { icon: FiUsers, title: 'Dedicated Support', desc: 'Get access to a personalized partner dashboard and marketing assets.' },
    { icon: FiTrendingUp, title: 'Audience Growth', desc: 'Cross-promotions and featured highlights on NutriCart social channels.' }
  ];

  return (
    <Box minH="100vh">
      {/* Hero Section */}
      <Box bg="brand.500" color="white" py={{ base: 16, md: 24 }}>
        <Box maxW="1200px" mx="auto" px={4} textAlign="center">
          <Badge mb={4} colorScheme="yellow" bg="yellow.400" color="black" px={3} py={1} borderRadius="full">
            <HStack><Icon as={FiStar} /><Text>AMBASSADOR PROGRAM</Text></HStack>
          </Badge>
          <Heading size="3xl" mb={6}>Partner With NutriCart</Heading>
          <Text fontSize="xl" maxW="800px" mx="auto" opacity={0.9}>
            Join the revolution in healthy eating. Collaborate with us through our Digital Marketing Ambassador program and help spread wellness while growing your own brand.
          </Text>
        </Box>
      </Box>

      {/* Main Content */}
      <Box maxW="1200px" mx="auto" px={4} py={16}>
        <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={12}>
          
          {/* Left Column: Info & Benefits */}
          <VStack align="start" spacing={10}>
            <Box>
              <Heading size="xl" mb={4}>Why collaborate with us?</Heading>
              <Text color="gray.600" fontSize="lg">
                Whether you're an Instagram influencer, a TikTok nutrition guru, or a fitness blogger, we provide excellent affiliate structures, sponsorships, and free meal samples to help you produce authentic, converting content.
              </Text>
            </Box>

            <Grid templateColumns="1fr" gap={6} w="full">
              {benefits.map((benefit, idx) => (
                <Card key={idx} bg={bgColor} shadow="sm">
                  <CardBody>
                    <HStack spacing={4}>
                      <Flex bg={accentBg} p={3} borderRadius="lg" color="brand.600">
                        <Icon as={benefit.icon} boxSize={6} />
                      </Flex>
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="bold" fontSize="lg">{benefit.title}</Text>
                        <Text color="gray.500">{benefit.desc}</Text>
                      </VStack>
                    </HStack>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          </VStack>

          {/* Right Column: Application Form */}
          <Box>
            <Card bg={bgColor} shadow="xl" borderRadius="xl" overflow="hidden">
              <Box bg="gray.50" borderBottomWidth="1px" p={6}>
                <Heading size="md">Apply for Collaboration</Heading>
                <Text color="gray.500" fontSize="sm" mt={1}>Takes less than 2 minutes</Text>
              </Box>
              <CardBody p={8}>
                {submitted && (
                  <Alert status="success" mb={6} borderRadius="md">
                    <AlertIcon />
                    Application received! Our partnership team will be in touch shortly.
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <VStack spacing={5}>
                    <Box w="full">
                      <Text fontWeight="medium" mb={2}>Full Name</Text>
                      <Input 
                        placeholder="Jane Doe" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </Box>
                    <Box w="full">
                      <Text fontWeight="medium" mb={2}>Primary Platform</Text>
                      <Input 
                        placeholder="e.g. Instagram, YouTube, TikTok" 
                        required 
                        value={formData.platform}
                        onChange={(e) => setFormData({...formData, platform: e.target.value})}
                      />
                    </Box>
                    <Box w="full">
                      <Text fontWeight="medium" mb={2}>Profile URL / Handle</Text>
                      <Input 
                        placeholder="@yourhandle" 
                        required 
                        value={formData.handle}
                        onChange={(e) => setFormData({...formData, handle: e.target.value})}
                      />
                    </Box>
                    <Box w="full">
                      <Text fontWeight="medium" mb={2}>How do you want to collaborate?</Text>
                      <Textarea 
                        placeholder="Tell us about your audience and marketing ideas..." 
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </Box>
                    <Button 
                      type="submit" 
                      colorScheme="brand" 
                      size="lg" 
                      w="full" 
                      rightIcon={<FiSend />}
                    >
                      Submit Application
                    </Button>
                  </VStack>
                </form>
              </CardBody>
            </Card>
          </Box>
          
        </Grid>
      </Box>
    </Box>
  );
};

// We use a small local Badge component as it wasn't imported from chakra initially
const Badge = ({ children, ...props }) => (
  <Box display="inline-block" {...props}>
    {children}
  </Box>
);

export default DigitalMarketing;
