import React from 'react';
import {
  Box,
  Heading,
  Text,
  VStack,
  UnorderedList,
  ListItem,
  Divider,
  useColorModeValue,
  Flex,
  Icon
} from '@chakra-ui/react';
import { FiShield } from 'react-icons/fi';

const Privacy = () => {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box py={10} bg={useColorModeValue('gray.50', 'gray.900')} minH="100vh">
      <Box maxW="800px" mx="auto" px={4}>
        <Box bg={bgColor} p={{ base: 6, md: 10 }} borderRadius="xl" shadow="sm" borderWidth="1px" borderColor={borderColor}>
          
          <Flex align="center" gap={3} mb={6}>
            <Icon as={FiShield} boxSize={8} color="brand.500" />
            <Heading size="xl">Privacy Policy</Heading>
          </Flex>
          
          <Text color="gray.500" mb={8}>
            Last updated: April 17, 2026
          </Text>

          <VStack spacing={6} align="start">
            <Box>
              <Heading size="md" mb={3}>1. Information We Collect</Heading>
              <Text color="gray.600" lineHeight="tall">
                We collect information you provide directly to us when you create an account, make a purchase, or communicate with us. This is a demonstration environment, therefore the "data" harvested is entirely mocked and does not communicate with external analytics handlers. Data we conceptually store includes:
              </Text>
              <UnorderedList mt={2} pl={5} color="gray.600" spacing={2}>
                <ListItem>Name, email address, and demographic information</ListItem>
                <ListItem>Dietary preferences and health goals</ListItem>
                <ListItem>Shipping addresses and basic contact details</ListItem>
              </UnorderedList>
            </Box>

            <Divider />

            <Box>
              <Heading size="md" mb={3}>2. How We Use Your Information</Heading>
              <Text color="gray.600" lineHeight="tall">
                In this simulated environment, your information remains inside your localized browser instance (`localStorage`). We use this local data to personalize your mock recommendations, track loyalty points across your active session, and simulate order dispatching.
              </Text>
            </Box>

            <Divider />

            <Box>
              <Heading size="md" mb={3}>3. Payment Security</Heading>
              <Text color="gray.600" lineHeight="tall">
                We leverage secure standard integration methods (such as Razorpay). We do not store, intercept, or process credit card numbers directly on NutriCart servers. All transactional capabilities rely on verified ecosystem partners.
              </Text>
            </Box>

            <Divider />

            <Box>
              <Heading size="md" mb={3}>4. Cookies and Tracking</Heading>
              <Text color="gray.600" lineHeight="tall">
                NutriCart uses ephemeral browser storage mechanism to simulate your authentication state. No tracking beacons or cross-site fingerprinting technologies are included in this software stack. Clearing your browser cache will reset your entire relationship with the platform.
              </Text>
            </Box>

            <Divider />

            <Box>
              <Heading size="md" mb={3}>5. Contact Us</Heading>
              <Text color="gray.600" lineHeight="tall">
                If you have any questions about this Privacy Policy, please contact us at <strong>privacy@nutricart.com</strong>.
              </Text>
            </Box>
          </VStack>
        </Box>
      </Box>
    </Box>
  );
};

export default Privacy;
