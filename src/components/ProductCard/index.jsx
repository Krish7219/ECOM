import React from 'react';
import { Box, Flex, Badge, Button, Text, HStack, VStack, Icon, Progress, Tooltip } from '@chakra-ui/react';
import { FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cart';

const ProductCard = ({ product, showAddToCart = true }) => {
  const navigate = useNavigate();
  const { addItem } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addItem(product.id, 1);
  };

  const handleQuickView = () => {
    navigate(`/products/${product.id}`);
  };

  const discountPercent = Math.round((1 - product.price / product.originalPrice) * 100);

  // Calculate avg daily protein
  const avgDailyProtein = product.nutrition
    ? (product.nutrition.protein / product.servings).toFixed(1)
    : '0';

  return (
    <Box
      bg="white"
      borderRadius="lg"
      borderWidth="1px"
      borderColor="gray.200"
      overflow="hidden"
      transition="all 0.2s"
      _hover={{ shadow: 'lg', transform: 'translateY(-4px)', borderColor: 'brand.300' }}
      cursor="pointer"
      onClick={handleQuickView}
    >
      {/* Image container with badges */}
      <Box position="relative">
        <Box
          bgImage={product.image}
          bgSize="cover"
          bgPosition="center"
          h="200px"
          w="full"
        />
        {/* Discount badge */}
        {discountPercent > 0 && (
          <Badge
            position="absolute"
            top={2}
            left={2}
            colorScheme="red"
            borderRadius="full"
            px={2}
          >
            {discountPercent}% OFF
          </Badge>
        )}
        {/* Health goal badges */}
        <HStack position="absolute" top={2} right={2} spacing={1}>
          {product.healthGoal.slice(0, 2).map(goal => (
            <Tooltip key={goal} label={goal.replace('_', ' ')}>
              <Badge
                colorScheme={goal === 'weight_loss' ? 'blue' : goal === 'muscle_gain' ? 'green' : 'teal'}
                fontSize="0.6em"
              >
                {goal.split('_')[0]}
              </Badge>
            </Tooltip>
          ))}
        </HStack>
        {/* Organic badge */}
        {product.isOrganic && (
          <Badge
            position="absolute"
            bottom={2}
            left={2}
            colorScheme="green"
          >
            Organic
          </Badge>
        )}
        {/* Quick add button */}
        {showAddToCart && (
          <Box position="absolute" bottom={2} right={2}>
            <Button
              size="sm"
              colorScheme="brand"
              borderRadius="full"
              onClick={handleAddToCart}
              leftIcon={<FiShoppingCart />}
            >
              Add
            </Button>
          </Box>
        )}
      </Box>

      {/* Content */}
      <VStack align="start" spacing={2} p={4}>
        {/* Vendor info */}
        <Text fontSize="xs" color="gray.500" fontWeight="medium">
          Vendor #{product.vendorId}
        </Text>

        {/* Title and rating */}
        <Text
          fontWeight="semibold"
          fontSize="md"
          noOfLines={2}
          lineHeight="tight"
        >
          {product.name}
        </Text>

        {/* Rating */}
        <HStack spacing={1}>
          {[...Array(5)].map((_, i) => (
            <Icon
              key={i}
              as={FiStar}
              size={12}
              color={i < Math.floor(product.rating) ? 'yellow.400' : 'gray.300'}
            />
          ))}
          <Text fontSize="xs" color="gray.500">
            ({product.reviewCount})
          </Text>
        </HStack>

        {/* Nutrition summary */}
        <HStack spacing={4} fontSize="xs" color="gray.500">
          <Tooltip label="Calories">
            <Box textAlign="center">
              <Text fontWeight="bold" color="brand.500">
                {product.nutrition?.calories || 0}
              </Text>
              <Text>cal</Text>
            </Box>
          </Tooltip>
          <Tooltip label="Protein">
            <Box textAlign="center">
              <Text fontWeight="bold" color="green.500">
                {product.nutrition?.protein || 0}g
              </Text>
              <Text>prot</Text>
            </Box>
          </Tooltip>
          <Tooltip label="Avg Protein Per Serving">
            <Box textAlign="center">
              <Text fontWeight="bold" color="teal.500">
                {avgDailyProtein}g
              </Text>
              <Text>daily*</Text>
            </Box>
          </Tooltip>
        </HStack>

        {/* Tags */}
        <HStack spacing={1} flexWrap="wrap">
          {product.tags.slice(0, 3).map(tag => (
            <Badge key={tag} variant="subtle" colorScheme="gray" fontSize="0.65em">
              {tag.replace('-', ' ')}
            </Badge>
          ))}
        </HStack>

        {/* Price */}
        <Flex w="full" justify="space-between" align="center" pt={2}>
          <Box>
            <Text fontWeight="bold" fontSize="lg" color="brand.600">
              ${product.price.toFixed(2)}
            </Text>
            {product.originalPrice > product.price && (
              <Text fontSize="xs" color="gray.400" textDecoration="line-through">
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </Box>
          <Button
            size="sm"
            variant="outline"
            colorScheme="brand"
            onClick={(e) => { e.stopPropagation(); handleQuickView(); }}
          >
            View
          </Button>
        </Flex>

        {/* Prep time */}
        <Text fontSize="xs" color="gray.500">
          Prep time: {product.prepTime} | Servings: {product.servings}
        </Text>
      </VStack>
    </Box>
  );
};

export default ProductCard;
