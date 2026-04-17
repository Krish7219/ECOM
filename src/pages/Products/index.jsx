import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Grid,
  GridItem,
  Button,
  Input,
  Select,
  SimpleGrid,
  Badge,
  Flex,
  Icon,
  Spinner,
  Heading,
  useColorModeValue,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Checkbox,
   Wrap,
   WrapItem,
   Container
} from '@chakra-ui/react';
import { FiSearch, FiFilter, FiX, FiGrid, FiList } from 'react-icons/fi';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard';
import { mockProducts } from '../../data/mockData';
import { categories, healthGoals } from '../../data/mockData';

const ITEMS_PER_PAGE = 9;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts] = useState(mockProducts);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid');

  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedGoal, setSelectedGoal] = useState(searchParams.get('goal') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedSubcategory, setSelectedSubcategory] = useState(searchParams.get('subcategory') || '');
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [selectedTag, setSelectedTag] = useState([]);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popular');

  // Available tags
  const allTags = useMemo(() => {
    const tags = new Set();
    allProducts.forEach(p => p.tags.forEach(t => tags.add(t)));
    return Array.from(tags);
  }, [allProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Goal filter
    if (selectedGoal) {
      result = result.filter(p => p.healthGoal.includes(selectedGoal));
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Subcategory filter
    if (selectedSubcategory) {
      result = result.filter(p => p.subcategory === selectedSubcategory);
    }

    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Tags filter
    if (selectedTag.length > 0) {
      result = result.filter(p => selectedTag.some(tag => p.tags.includes(tag)));
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
      case 'trending':
      default:
        result.sort((a, b) => b.trendScore - a.trendScore);
        break;
    }

    return result;
  }, [allProducts, searchQuery, selectedGoal, selectedCategory, selectedSubcategory, priceRange, selectedTag, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
    // Update URL params
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedGoal) params.set('goal', selectedGoal);
    if (selectedCategory) params.set('category', selectedCategory);
    if (sortBy !== 'popular') params.set('sort', sortBy);
    setSearchParams(params);
  }, [searchQuery, selectedGoal, selectedCategory, sortBy, setSearchParams]);

  const toggleTag = (tag) => {
    setSelectedTag(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedGoal('');
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedTag([]);
    setPriceRange([0, 50]);
    setSortBy('popular');
    setSearchParams({});
  };

  const activeFiltersCount = [
    searchQuery,
    selectedGoal,
    selectedCategory,
    selectedTag.length,
    priceRange[0] > 0 || priceRange[1] < 50 ? 1 : 0
  ].filter(Boolean).length;

  const bgColor = useColorModeValue('gray.50', 'gray.700');

  return (
    <Box bg={bgColor} minH="100vh" py={8}>
      <Container maxW="1400px" px={4}>
        {/* Header */}
        <VStack spacing={2} mb={8} textAlign="center">
          <Heading fontSize="3xl" fontWeight="bold">
            Explore Our Menu
          </Heading>
          <Text color="gray.500" maxW="600px">
            Discover chef-prepared meals tailored to your health goals
          </Text>
        </VStack>

        <Grid templateColumns={{ base: '1fr', lg: '250px 1fr' }} gap={6}>
          {/* Filters Sidebar */}
          <GridItem>
            <VStack
              align="start"
              spacing={6}
              bg="white"
              p={6}
              borderRadius="lg"
              boxShadow="sm"
              display={{ base: 'none', lg: 'flex' }}
            >
              <Flex justify="space-between" align="center" w="full">
                <Text fontWeight="bold" fontSize="lg">Filters</Text>
                {activeFiltersCount > 0 && (
                  <Button size="xs" variant="ghost" colorScheme="red" onClick={clearFilters}>
                    Clear all
                  </Button>
                )}
              </Flex>

              {/* Search */}
              <Box w="full">
                <Text fontWeight="medium" mb={2}>Search</Text>
                <Input
                  placeholder="Search meals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<FiSearch />}
                  size="sm"
                />
              </Box>

              {/* Health Goals */}
              <Box w="full">
                <Text fontWeight="medium" mb={2}>Health Goal</Text>
                <VStack align="start" spacing={1}>
                  <Checkbox
                    isChecked={selectedGoal === ''}
                    onChange={() => setSelectedGoal('')}
                    colorScheme="brand"
                  >
                    All Goals
                  </Checkbox>
                  {healthGoals.map(goal => (
                    <Checkbox
                      key={goal.id}
                      isChecked={selectedGoal === goal.id}
                      onChange={() => setSelectedGoal(selectedGoal === goal.id ? '' : goal.id)}
                      colorScheme={goal.color}
                    >
                      {goal.name}
                    </Checkbox>
                  ))}
                </VStack>
              </Box>

              {/* Categories */}
              <Box w="full">
                <Text fontWeight="medium" mb={2}>Category</Text>
                <VStack align="start" spacing={1}>
                  <Checkbox
                    isChecked={selectedCategory === ''}
                    onChange={() => { setSelectedCategory(''); setSelectedSubcategory(''); }}
                    colorScheme="brand"
                  >
                    All Categories
                  </Checkbox>
                  {categories.map(cat => (
                    <Checkbox
                      key={cat.id}
                      isChecked={selectedCategory === cat.id}
                      onChange={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}
                      colorScheme="brand"
                      pl={4}
                    >
                      {cat.icon} {cat.name}
                    </Checkbox>
                  ))}
                </VStack>
              </Box>

              {/* Subcategories based on selected category */}
              {selectedCategory && (
                <Box w="full">
                  <Text fontWeight="medium" mb={2}>Subcategory</Text>
                  <VStack align="start" spacing={1}>
                    <Checkbox
                      isChecked={selectedSubcategory === ''}
                      onChange={() => setSelectedSubcategory('')}
                      colorScheme="brand"
                    >
                      All
                    </Checkbox>
                    {categories.find(c => c.id === selectedCategory)?.subcategories?.map(sub => (
                      <Checkbox
                        key={sub}
                        isChecked={selectedSubcategory === sub}
                        onChange={() => setSelectedSubcategory(selectedSubcategory === sub ? '' : sub)}
                        colorScheme="brand"
                        pl={4}
                      >
                        {sub.replace('-', ' ')}
                      </Checkbox>
                    ))}
                  </VStack>
                </Box>
              )}

              {/* Price Range */}
              <Box w="full">
                <Text fontWeight="medium" mb={2}>Price Range</Text>
                <Slider
                  value={priceRange}
                  min={0}
                  max={50}
                  step={1}
                  onChange={setPriceRange}
                  colorScheme="brand"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb index={0} />
                  <SliderThumb index={1} />
                </Slider>
                <Flex justify="space-between" mt={2} fontSize="sm" color="gray.500">
                  <Text>${priceRange[0]}</Text>
                  <Text>${priceRange[1]}</Text>
                </Flex>
              </Box>

              {/* Tags */}
              <Box w="full">
                <Text fontWeight="medium" mb={2}>Dietary Tags</Text>
                <Wrap spacing={2}>
                  {allTags.map(tag => (
                    <WrapItem key={tag}>
                      <Badge
                        cursor="pointer"
                        variant={selectedTag.includes(tag) ? 'solid' : 'outline'}
                        colorScheme={selectedTag.includes(tag) ? 'brand' : 'gray'}
                        onClick={() => toggleTag(tag)}
                      >
                        {tag.replace('-', ' ')}
                      </Badge>
                    </WrapItem>
                  ))}
                </Wrap>
              </Box>
            </VStack>
          </GridItem>

          {/* Products Grid */}
          <GridItem>
            {/* Mobile filter bar */}
            <HStack
              mb={4}
              display={{ base: 'flex', lg: 'none' }}
              p={4}
              bg="white"
              borderRadius="lg"
              boxShadow="sm"
            >
              <Input
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<FiSearch />}
                size="sm"
                flex={1}
              />
              <Button leftIcon={<FiFilter />} colorScheme="brand" size="sm">
                Filters
              </Button>
            </HStack>

            {/* Sort bar */}
            <Flex justify="space-between" align="center" mb={6} wrap="wrap" gap={4}>
              <HStack>
                <Text fontWeight="medium" fontSize="sm" color="gray.600">
                  {filteredProducts.length} products
                </Text>
              </HStack>
              <HStack spacing={2}>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  size="sm"
                  w="180px"
                >
                  <option value="popular">Trending</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </Select>
                <HStack spacing={1}>
                  <Button
                    size="sm"
                    variant={viewMode === 'grid' ? 'solid' : 'outline'}
                    colorScheme={viewMode === 'grid' ? 'brand' : 'gray'}
                    onClick={() => setViewMode('grid')}
                  >
                    <Icon as={FiGrid} />
                  </Button>
                  <Button
                    size="sm"
                    variant={viewMode === 'list' ? 'solid' : 'outline'}
                    colorScheme={viewMode === 'list' ? 'brand' : 'gray'}
                    onClick={() => setViewMode('list')}
                  >
                    <Icon as={FiList} />
                  </Button>
                </HStack>
              </HStack>
            </Flex>

            {/* Active filters */}
            {activeFiltersCount > 0 && (
              <HStack mb={4} wrap="wrap" gap={2}>
                {searchQuery && (
                  <Badge variant="solid" colorScheme="brand" display="flex" alignItems="center" gap={1}>
                    Search: {searchQuery} <Icon as={FiX} onClick={() => setSearchQuery('')} cursor="pointer" />
                  </Badge>
                )}
                {selectedGoal && (
                  <Badge variant="solid" colorScheme="green" display="flex" alignItems="center" gap={1}>
                    Goal: {healthGoals.find(g => g.id === selectedGoal)?.name}
                    <Icon as={FiX} onClick={() => setSelectedGoal('')} cursor="pointer" />
                  </Badge>
                )}
                {selectedCategory && (
                  <Badge variant="solid" colorScheme="teal" display="flex" alignItems="center" gap={1}>
                    {categories.find(c => c.id === selectedCategory)?.name}
                    <Icon as={FiX} onClick={() => { setSelectedCategory(''); setSelectedSubcategory(''); }} cursor="pointer" />
                  </Badge>
                )}
                {selectedTag.map(tag => (
                  <Badge key={tag} variant="solid" colorScheme="purple" display="flex" alignItems="center" gap={1}>
                    {tag.replace('-', ' ')}
                    <Icon as={FiX} onClick={() => toggleTag(tag)} cursor="pointer" />
                  </Badge>
                ))}
              </HStack>
            )}

            {/* Products */}
            {loading ? (
              <Flex justify="center" align="center" h="200px">
                <Spinner size="xl" color="brand.500" />
              </Flex>
            ) : paginatedProducts.length === 0 ? (
              <Flex
                direction="column"
                align="center"
                justify="center"
                py={20}
                bg="white"
                borderRadius="lg"
                borderWidth="1px"
                borderColor="gray.200"
              >
                <Text fontSize="4xl" mb={4}>🔍</Text>
                <Text fontSize="xl" fontWeight="medium" mb={2}>No products found</Text>
                <Text color="gray.500" mb={4}>Try adjusting your filters</Text>
                <Button colorScheme="brand" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </Flex>
            ) : (
              <>
                <SimpleGrid
                  columns={{ base: 1, sm: 2, lg: viewMode === 'grid' ? 3 : 1 }}
                  spacing={6}
                >
                  {paginatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </SimpleGrid>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Flex justify="center" mt={8} gap={2}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      isDisabled={currentPage === 1}
                    >
                      Previous
                    </Button>

                    <HStack spacing={1}>
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(page => {
                          if (totalPages <= 7) return true;
                          if (page === 1 || page === totalPages) return true;
                          if (Math.abs(page - currentPage) <= 1) return true;
                          return false;
                        })
                        .map((page, idx, arr) => {
                          const prevPage = arr[idx - 1];
                          const showEllipsis = prevPage && page - prevPage > 1;

                          return (
                            <React.Fragment key={page}>
                              {showEllipsis && (
                                <Text px={2}>...</Text>
                              )}
                              <Button
                                size="sm"
                                variant={currentPage === page ? 'solid' : 'outline'}
                                colorScheme={currentPage === page ? 'brand' : 'gray'}
                                onClick={() => setCurrentPage(page)}
                              >
                                {page}
                              </Button>
                            </React.Fragment>
                          );
                        })}
                    </HStack>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      isDisabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </Flex>
                )}
              </>
            )}
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
};

export default Products;
