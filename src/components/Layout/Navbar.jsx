import React, { useState } from 'react';
import {
  Box,
  Flex,
  Button,
  IconButton,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  useDisclosure,
  HStack,
  VStack,
  Text,
  Badge,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Input,
  Icon,
  Tooltip
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  FiShoppingCart,
  FiMenu,
  FiSearch,
  FiUser,
  FiLogOut,
  FiHeart,
  FiPackage,
  FiDollarSign,
  FiHome,
  FiGrid,
  FiTruck,
  FiChevronDown,
  FiBell,
  FiSettings
} from 'react-icons/fi';
import { useAuth } from '../../context/auth';
import { useCart } from '../../context/cart';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount, toggleCart } = useCart();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', path: '/', icon: FiHome },
    { label: 'Products', path: '/products', icon: FiGrid },
    { label: 'My Orders', path: '/dashboard', icon: FiPackage, auth: true }
  ];

  return (
    <Box
      bg="white"
      boxShadow="sm"
      position="sticky"
      top={0}
      zIndex={100}
      borderBottom="1px solid"
      borderColor="gray.200"
    >
      <Flex maxW="1400px" mx="auto" align="center" justify="space-between" p={4}>
        {/* Logo */}
        <RouterLink to="/">
          <Flex align="center" gap={2}>
            <Box
              fontSize="2xl"
              fontWeight="bold"
              bgGradient="linear(to-r, brand.500, accent.500)"
              bgClip="text"
            >
              NutriCart
            </Box>
          </Flex>
        </RouterLink>

        {/* Search Bar - Hidden on mobile */}
        <Box display={{ base: 'none', md: 'block' }} flex="1" maxW="500px" mx={8}>
          <form onSubmit={handleSearch}>
            <Input
              placeholder="Search healthy meals, products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              bg="gray.50"
              border="none"
              _hover={{ bg: 'gray.100' }}
              _focus={{ bg: 'white', borderColor: 'brand.500' }}
            />
          </form>
        </Box>

        {/* Desktop Navigation */}
        <HStack spacing={4} display={{ base: 'none', md: 'flex' }}>
          {navLinks
            .filter(link => !link.auth || (link.auth && isAuthenticated))
            .map((link) => (
              <Button
                key={link.path}
                as={RouterLink}
                to={link.path}
                variant="ghost"
                size="sm"
                fontWeight="medium"
              >
                {link.label}
              </Button>
            ))}
        </HStack>

        {/* Right side actions */}
        <HStack spacing={3}>
          {/* Mobile search button */}
          <IconButton
            aria-label="Search"
            icon={<FiSearch />}
            variant="ghost"
            display={{ base: 'flex', md: 'none' }}
          />

          {/* Notifications */}
          {isAuthenticated && (
            <Tooltip label="Notifications" placement="bottom">
              <IconButton
                aria-label="Notifications"
                icon={<FiBell />}
                variant="ghost"
                size="sm"
              />
            </Tooltip>
          )}

          {/* Cart */}
          <Tooltip label="Shopping Cart" placement="bottom">
            <IconButton
              aria-label="Cart"
              icon={
                <Box position="relative">
                  <FiShoppingCart size={20} />
                  {itemCount > 0 && (
                    <Badge
                      position="absolute"
                      top="-8px"
                      right="-8px"
                      borderRadius="full"
                      colorScheme="brand"
                      fontSize="0.7em"
                      minW="18px"
                      height="18px"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      {itemCount}
                    </Badge>
                  )}
                </Box>
              }
              variant="ghost"
              size="sm"
              onClick={toggleCart}
            />
          </Tooltip>

          {/* User menu or Login button */}
          {isAuthenticated ? (
            <Menu>
              <MenuButton
                as={Button}
                variant="ghost"
                size="sm"
                leftIcon={<Avatar size="xs" name={user?.name} bg="brand.500" />}
                rightIcon={<FiChevronDown size={14} />}
              >
                <Text display={{ base: 'none', md: 'block' }} fontSize="sm">
                  {user?.name?.split(' ')[0]}
                </Text>
              </MenuButton>
              <MenuList>
                <MenuItem as={RouterLink} to="/dashboard" icon={<FiUser />}>
                  My Dashboard
                </MenuItem>
                <MenuItem as={RouterLink} to="/dashboard?tab=orders" icon={<FiPackage />}>
                  My Orders
                </MenuItem>
                <MenuItem as={RouterLink} to="/dashboard?tab=loyalty" icon={<FiDollarSign />}>
                  Loyalty Points {user?.loyaltyPoints && `(${user.loyaltyPoints})`}
                </MenuItem>
                <MenuItem as={RouterLink} to="/subscription" icon={<FiHeart />}>
                  Subscriptions
                </MenuItem>
                <MenuItem as={RouterLink} to="/vendor-insights" icon={<FiSettings />}>
                  Vendor Insights
                </MenuItem>
                <MenuDivider />
                <MenuItem onClick={handleLogout} icon={<FiLogOut />} color="red.500">
                  Logout
                </MenuItem>
              </MenuList>
            </Menu>
          ) : (
            <HStack spacing={2}>
              <Button
                as={RouterLink}
                to="/login"
                variant="ghost"
                size="sm"
              >
                Login
              </Button>
              <Button
                as={RouterLink}
                to="/register"
                colorScheme="brand"
                size="sm"
              >
                Sign Up
              </Button>
            </HStack>
          )}

          {/* Mobile menu button */}
          <IconButton
            aria-label="Menu"
            icon={<FiMenu />}
            variant="ghost"
            display={{ base: 'flex', md: 'none' }}
            onClick={onOpen}
          />
        </HStack>
      </Flex>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="1px">
            Menu
          </DrawerHeader>
          <DrawerBody p={0}>
            <VStack spacing={0} align="stretch">
              <Box p={4}>
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Box>
              {navLinks
                .filter(link => !link.auth || (link.auth && isAuthenticated))
                .map((link) => (
                  <Button
                    key={link.path}
                    as={RouterLink}
                    to={link.path}
                    variant="ghost"
                    w="full"
                    justifyContent="flex-start"
                    leftIcon={<Icon as={link.icon} />}
                    onClick={onClose}
                  >
                    {link.label}
                  </Button>
                ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Cart Drawer */}
      <CartDrawer />
    </Box>
  );
};

const CartDrawer = () => {
  const { items, getItemsWithDetails, getCartTotals, updateQuantity, removeItem, isOpen, closeCart } = useCart();
  const navigate = useNavigate();

  const cartItems = getItemsWithDetails();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <Drawer isOpen={isOpen} placement="right" onClose={closeCart}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerHeader borderBottomWidth="1px">
          Shopping Cart
        </DrawerHeader>
        <DrawerBody p={0}>
          <VStack spacing={0} align="stretch" h="full">
            {cartItems.length === 0 ? (
              <Box p={8} textAlign="center">
                <Text color="gray.500" mb={4}>Your cart is empty</Text>
                <Button
                  as={RouterLink}
                  to="/products"
                  colorScheme="brand"
                  onClick={closeCart}
                >
                  Browse Products
                </Button>
              </Box>
            ) : (
              <>
                <Box overflowY="auto" maxH="60vh">
                  {cartItems.map(({ productId, quantity, price, product }) => (
                    <Flex key={productId} p={4} borderBottomWidth="1px" borderColor="gray.100">
                      <Box
                        w="60px"
                        h="60px"
                        borderRadius="md"
                        bgImage={product?.image}
                        bgSize="cover"
                        bgPosition="center"
                        flexShrink={0}
                      />
                      <Flex flex={1} direction="column" ml={3}>
                        <Text fontWeight="medium" fontSize="sm" noOfLines={2}>
                          {product?.name}
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                          ${price.toFixed(2)}
                        </Text>
                        <HStack mt={1}>
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => updateQuantity(productId, quantity - 1)}
                          >
                            -
                          </Button>
                          <Text fontSize="sm">{quantity}</Text>
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => updateQuantity(productId, quantity + 1)}
                          >
                            +
                          </Button>
                          <Button
                            size="xs"
                            variant="ghost"
                            colorScheme="red"
                            ml="auto"
                            onClick={() => removeItem(productId)}
                          >
                            Remove
                          </Button>
                        </HStack>
                      </Flex>
                    </Flex>
                  ))}
                </Box>

                <Box p={4} borderTopWidth="1px" borderColor="gray.200">
                  <Flex justify="space-between" mb={2}>
                    <Text>Subtotal:</Text>
                    <Text fontWeight="bold">${getCartTotals().subtotal.toFixed(2)}</Text>
                  </Flex>
                  <Flex justify="space-between" mb={2}>
                    <Text>Shipping:</Text>
                    <Text>{getCartTotals().shipping === 0 ? 'Free' : `$${getCartTotals().shipping.toFixed(2)}`}</Text>
                  </Flex>
                  <Flex justify="space-between" mb={3}>
                    <Text>Tax (10%):</Text>
                    <Text>${getCartTotals().tax.toFixed(2)}</Text>
                  </Flex>
                  <Flex justify="space-between" mb={4}>
                    <Text fontWeight="bold" fontSize="lg">Total:</Text>
                    <Text fontWeight="bold" fontSize="lg" color="brand.600">
                      ${getCartTotals().total.toFixed(2)}
                    </Text>
                  </Flex>
                  <Button
                    colorScheme="brand"
                    w="full"
                    size="lg"
                    onClick={handleCheckout}
                  >
                    Checkout ({cartItems.length} items)
                  </Button>
                </Box>
              </>
            )}
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default Navbar;
