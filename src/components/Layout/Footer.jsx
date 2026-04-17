import React from 'react';
import { Box, Flex, Text, Link as ChakraLink, Icon, Button, HStack, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiHeart,
  FiMail,
  FiPhone,
  FiMapPin
} from 'react-icons/fi';

const Footer = () => {
  return (
    <Box bg="gray.800" color="white" mt="auto">
      <Box maxW="1400px" mx="auto" py={12} px={6}>
        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" gap={8}>
          {/* Company Info */}
          <Box flex={1}>
            <Text
              fontSize="xl"
              fontWeight="bold"
              mb={4}
              bgGradient="linear(to-r, brand.400, accent.400)"
              bgClip="text"
            >
              NutriCart
            </Text>
            <Text color="gray.300" fontSize="sm" mb={4}>
              Your trusted partner for healthy, fresh, and delicious meals delivered straight to your door.
              We believe in transparent nutrition and sustainable eating.
            </Text>
            <HStack spacing={4}>
              <ChakraLink href="#" aria-label="Facebook">
                <Icon as={FiFacebook} boxSize={5} />
              </ChakraLink>
              <ChakraLink href="#" aria-label="Twitter">
                <Icon as={FiTwitter} boxSize={5} />
              </ChakraLink>
              <ChakraLink href="#" aria-label="Instagram">
                <Icon as={FiInstagram} boxSize={5} />
              </ChakraLink>
            </HStack>
          </Box>

          {/* Quick Links */}
          <Box flex={1}>
            <Text fontWeight="semibold" mb={4}>Quick Links</Text>
            <VStack align="start" spacing={2}>
              <ChakraLink as={RouterLink} to="/products" color="gray.300" _hover={{ color: 'white' }}>
                All Products
              </ChakraLink>
              <ChakraLink as={RouterLink} to="/products?category=meals" color="gray.300" _hover={{ color: 'white' }}>
                Meals
              </ChakraLink>
              <ChakraLink as={RouterLink} to="/subscription" color="gray.300" _hover={{ color: 'white' }}>
                Subscription Plans
              </ChakraLink>
              <ChakraLink as={RouterLink} to="/vendor-insights" color="gray.300" _hover={{ color: 'white' }}>
                Vendor Insights
              </ChakraLink>
              <ChakraLink as={RouterLink} to="/digital-marketing" color="gray.300" _hover={{ color: 'white' }}>
                Partner With Us
              </ChakraLink>
            </VStack>
          </Box>

          {/* Customer Service */}
          <Box flex={1}>
            <Text fontWeight="semibold" mb={4}>Customer Service</Text>
            <VStack align="start" spacing={2}>
              <ChakraLink href="#" color="gray.300" _hover={{ color: 'white' }}>
                FAQ
              </ChakraLink>
              <ChakraLink href="#" color="gray.300" _hover={{ color: 'white' }}>
                Shipping Policy
              </ChakraLink>
              <ChakraLink href="#" color="gray.300" _hover={{ color: 'white' }}>
                Return Policy
              </ChakraLink>
              <ChakraLink as={RouterLink} to="/privacy" color="gray.300" _hover={{ color: 'white' }}>
                Privacy Policy
              </ChakraLink>
            </VStack>
          </Box>

          {/* Contact */}
          <Box flex={1}>
            <Text fontWeight="semibold" mb={4}>Contact Us</Text>
            <VStack align="start" spacing={3}>
              <HStack>
                <Icon as={FiMapPin} color="brand.400" />
                <Text color="gray.300" fontSize="sm">
                  123 Nutrition Street, San Francisco, CA 94107
                </Text>
              </HStack>
              <HStack>
                <Icon as={FiPhone} color="brand.400" />
                <Text color="gray.300" fontSize="sm">
                  +1 (555) 123-4567
                </Text>
              </HStack>
              <HStack>
                <Icon as={FiMail} color="brand.400" />
                <Text color="gray.300" fontSize="sm">
                  hello@nutricart.com
                </Text>
              </HStack>
            </VStack>
          </Box>
        </Flex>

        <Box
          mt={12}
          pt={6}
          borderTopWidth="1px"
          borderColor="gray.700"
          textAlign="center"
          color="gray.400"
          fontSize="sm"
        >
          <Text>
            Made with <Icon as={FiHeart} color="red.500" /> by NutriCart Team. All rights reserved.
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

const Layout = ({ children }) => {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      {/* Navbar would be imported here if we separated Navbar.jsx */}
      {children}
      <Footer />
    </Box>
  );
};

export default Footer;
export { Layout as LayoutWrapper };
