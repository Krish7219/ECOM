import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '../auth';
import { mockUsers, mockOrders, mockProducts } from '../../data/mockData';

const UserContext = createContext(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const { user, updateUser } = useAuth();
  const [userOrders, setUserOrders] = useState([]);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [weeklyHealthReport, setWeeklyHealthReport] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  // Load user-specific data
  useEffect(() => {
    if (user) {
      // Load orders for this user
      const orders = mockOrders.filter(o => o.userId === user.id);
      setUserOrders(orders);

      // Check onboarding status
      const onboarded = localStorage.getItem(`onboarding_complete_${user.id}`);
      setOnboardingComplete(!!onboarded);

      // Generate weekly health report (simulated)
      generateWeeklyReport(orders);

      // Generate recommendations
      generateRecommendations();
    }
  }, [user]);

  const generateWeeklyReport = (orders) => {
    if (!orders.length) return;

    const lastOrder = orders[orders.length - 1];
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
    const avgOrderValue = totalSpent / orders.length;

    // Calculate nutrition based on orders
    const totalCalories = orders.reduce((sum, order) => {
      return sum + order.items.reduce((itemSum, item) => {
        const product = mockProducts.find(p => p.id === item.productId);
        return itemSum + (product?.nutrition?.calories || 0) * item.quantity;
      }, 0);
    }, 0);

    const totalProtein = orders.reduce((sum, order) => {
      return sum + order.items.reduce((itemSum, item) => {
        const product = mockProducts.find(p => p.id === item.productId);
        return itemSum + (product?.nutrition?.protein || 0) * item.quantity;
      }, 0);
    }, 0);

    const report = {
      weekStart: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      weekEnd: new Date().toISOString().split('T')[0],
      totalOrders: orders.length,
      totalSpent: Math.round(totalSpent * 100) / 100,
      avgOrderValue: Math.round(avgOrderValue * 100) / 100,
      nutrition: {
        calories: Math.round(totalCalories),
        protein: Math.round(totalProtein),
        avgDailyCalories: Math.round(totalCalories / 7),
        avgDailyProtein: Math.round(totalProtein / 7)
      },
      topPurchasedItems: getTopItems(orders, 5),
      healthGoalProgress: calculateGoalProgress(orders),
      recommendations: generateNutritionRecommendendations(orders)
    };

    setWeeklyHealthReport(report);
  };

  const getTopItems = (orders, limit) => {
    const itemCounts = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        itemCounts[item.productId] = (itemCounts[item.productId] || 0) + item.quantity;
      });
    });

    return Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([productId, count]) => {
        const product = mockProducts.find(p => p.id === parseInt(productId));
        return { product, count };
      })
      .filter(item => item.product);
  };

  const calculateGoalProgress = (orders) => {
    const totalProtein = orders.reduce((sum, order) => {
      return sum + order.items.reduce((itemSum, item) => {
        const product = mockProducts.find(p => p.id === item.productId);
        return itemSum + (product?.nutrition?.protein || 0) * item.quantity;
      }, 0);
    }, 0);

    return {
      proteinIntake: Math.round(totalProtein / 7), // Avg daily protein
      goal: user?.healthGoal === 'muscle_gain' ? 150 : user?.healthGoal === 'weight_loss' ? 100 : 120,
      percentage: Math.min(Math.round((totalProtein / 7 / (user?.healthGoal === 'muscle_gain' ? 150 :
                                            user?.healthGoal === 'weight_loss' ? 100 : 120)) * 100), 100)
    };
  };

  const generateNutritionRecommendendations = (orders) => {
    // Simplified recommendation logic based on health goal
    const goal = user?.healthGoal || 'maintenance';
    const recommendations = [];

    if (goal === 'weight_loss') {
      recommendations.push(
        'Consider adding more high-protein, low-calorie meals like grilled chicken salads',
        'Your fiber intake could be improved - try incorporating more vegetables',
        'Meal prep can help with portion control'
      );
    } else if (goal === 'muscle_gain') {
      recommendations.push(
        'Increase protein intake with protein pancakes or whey-based products',
        'Consider adding complex carbs like quinoa bowls',
        'Post-workout recovery meals can optimize muscle growth'
      );
    } else {
      recommendations.push(
        'Maintain balanced macronutrients across your meals',
        'Include variety to get all essential nutrients',
        'Consider probiotic foods for gut health'
      );
    }

    return recommendations;
  };

  const generateRecommendations = () => {
    if (!user) return;

    const goal = user.healthGoal;
    const preferences = user.dietaryPreferences || [];

    // Generate personalized recommendations
    let recommendedProducts = mockProducts.filter(product => {
      // Match health goal
      const goalMatch = product.healthGoal.includes(goal);

      // Match dietary preferences
      const prefMatch = preferences.every(pref => {
        if (pref === 'vegetarian') return product.isVegan || product.tags.includes('vegetarian');
        if (pref === 'vegan') return product.isVegan;
        if (pref === 'keto') return product.tags.includes('keto');
        if (pref === 'high-protein') return product.nutrition?.protein >= 20;
        if (pref === 'low-carb') return product.nutrition?.carbs <= 20;
        return true;
      });

      return goalMatch && prefMatch;
    }).slice(0, 6);

    // Add trending items
    const trendingProducts = [...mockProducts]
      .sort((a, b) => b.trendScore - a.trendScore)
      .slice(0, 4)
      .filter(p => !recommendedProducts.find(r => r.id === p.id));

    // Combine and dedupe
    const allRecs = [...recommendedProducts, ...trendingProducts]
      .filter((p, i, arr) => arr.findIndex(x => x.id === p.id) === i)
      .slice(0, 10);

    // Repeat order suggestions based on user history
    const orderHistory = mockOrders.filter(o => o.userId === user.id);
    const frequentlyOrdered = getTopItems(orderHistory, 3)
      .map(item => item.product)
      .filter(Boolean);

    // Add frequently ordered items not already in recommendations
    frequentlyOrdered.forEach(p => {
      if (!allRecs.find(x => x.id === p.id)) {
        allRecs.unshift(p);
      }
    });

    setRecommendations(allRecs.slice(0, 10));
  };

  const completeOnboarding = (onboardingData) => {
    const updatedUser = { ...user, ...onboardingData };
    updateUser(updatedUser);

    localStorage.setItem(`onboarding_complete_${user.id}`, 'true');
    setOnboardingComplete(true);
  };

  const updateHealthGoal = (goal) => {
    updateUser({ healthGoal: goal });
    generateRecommendations();
  };

  const addSubscriptionPlan = (plan) => {
    const plans = user.subscriptionPlans || [];
    updateUser({ subscriptionPlans: [...plans, { ...plan, status: 'active' }] });
  };

  const cancelSubscription = (planId) => {
    const plans = (user.subscriptionPlans || []).map(p =>
      p.id === planId ? { ...p, status: 'cancelled' } : p
    );
    updateUser({ subscriptionPlans: plans });
  };

  const getRecommendedMeals = () => {
    return recommendations.filter(p =>
      p.category === 'meals' || p.category === 'subscription'
    );
  };

  const value = {
    orders: userOrders,
    onboardingComplete,
    weeklyHealthReport,
    recommendations,
    completeOnboarding,
    updateHealthGoal,
    addSubscriptionPlan,
    cancelSubscription,
    getRecommendedMeals
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
