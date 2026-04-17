import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockProducts, mockVendors, mockOrders } from '../../data/mockData';

const DemandContext = createContext(null);

export const useDemand = () => {
  const context = useContext(DemandContext);
  if (!context) {
    throw new Error('useDemand must be used within a DemandProvider');
  }
  return context;
};

export const DemandProvider = ({ children }) => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [demandInsights, setDemandInsights] = useState(null);

  useEffect(() => {
    calculateTrendingProducts();
    calculateDemandInsights();
  }, []);

  const calculateTrendingProducts = () => {
    // Calculate trend score based on multiple factors
    const scoredProducts = mockProducts.map(product => {
      const orderCount = mockOrders.reduce((sum, order) => {
        return sum + (order.items.find(item => item.productId === product.id)?.quantity || 0);
      }, 0);

      const reviewBoost = product.reviewCount * 0.5;
      const ratingBoost = product.rating * 10;
      const recencyBoost = product.isFeatured ? 20 : 0;

      const trendScore = orderCount + reviewBoost + ratingBoost + recencyBoost;

      return { ...product, trendScore };
    });

    scoredProducts.sort((a, b) => b.trendScore - a.trendScore);
    setTrendingProducts(scoredProducts.slice(0, 10));
  };

  const calculateDemandInsights = () => {
    // Calculate popular categories
    const categoryOrders = {};
    const vendorOrders = {};

    mockOrders.forEach(order => {
      order.items.forEach(item => {
        const product = mockProducts.find(p => p.id === item.productId);
        if (product) {
          categoryOrders[product.category] = (categoryOrders[product.category] || 0) + item.quantity;
          vendorOrders[product.vendorId] = (vendorOrders[product.vendorId] || 0) + item.quantity;
        }
      });
    });

    const popularCategories = Object.entries(categoryOrders)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([category, count]) => ({ category, count }));

    const topVendors = Object.entries(vendorOrders)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([vendorId, count]) => {
        const vendor = mockVendors.find(v => v.id === parseInt(vendorId));
        return { vendor, count };
      })
      .filter(v => v.vendor);

    const totalOrders = mockOrders.length;
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);

    setDemandInsights({
      popularCategories,
      topVendors,
      totalOrders,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      averageOrderValue: Math.round(totalRevenue / totalOrders * 100) / 100
    });
  };

  const getDemandBasedRecommendations = (userGoal, preferences, limit = 6) => {
    let recommendations = [];

    // Start with trending products
    recommendations = [...trendingProducts];

    // Filter by goal
    if (userGoal) {
      recommendations = recommendations.filter(p => p.healthGoal.includes(userGoal));
    }

    // Filter by preferences
    if (preferences) {
      recommendations = recommendations.filter(p => {
        return preferences.every(pref => {
          if (pref === 'vegan') return p.isVegan;
          if (pref === 'vegetarian') return p.isVegan || p.tags.includes('vegetarian');
          if (pref === 'keto') return p.tags.includes('keto');
          if (pref === 'high-protein') return p.nutrition.protein >= 20;
          if (pref === 'low-carb') return p.nutrition.carbs <= 20;
          return true;
        });
      });
    }

    // Add organic preference if applicable
    if (preferences?.includes('organic')) {
      recommendations = recommendations.filter(p => p.isOrganic);
    }

    // Sort by combination of trend score and rating
    recommendations.sort((a, b) => (b.trendScore * 0.6 + b.rating * 10 * 0.4) - (a.trendScore * 0.6 + a.rating * 10 * 0.4));

    return recommendations.slice(0, limit);
  };

  return (
    <DemandContext.Provider value={{
      trendingProducts,
      demandInsights,
      getDemandBasedRecommendations
    }}>
      {children}
    </DemandContext.Provider>
  );
};
