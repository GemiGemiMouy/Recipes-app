import React, { useState, useEffect, useContext } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, SPACING, SHADOWS, FONTS } from '../constants/theme';
import { getCategories, filterByCategory, searchMeals } from '../api/api';
import { FavoritesContext } from '../context/FavoritesContext';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - SPACING.m * 3) / 2;

export default function HomeScreen() {
    const navigation = useNavigation();
    const { favorites } = useContext(FavoritesContext);

    const [query, setQuery] = useState('');
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState('Beef');
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [viewMode, setViewMode] = useState('all');

    useEffect(() => {
        fetchCategories();
        fetchMeals();
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (query) {
                handleSearch();
            } else {
                if (viewMode === 'all') fetchMeals();
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [query, activeCategory, viewMode]);

    const fetchCategories = async () => {
        const data = await getCategories();
        setCategories(data);
    };

    const fetchMeals = async () => {
        if (viewMode === 'favorites') return;
        setLoading(true);
        const data = await filterByCategory(activeCategory);
        setMeals(data);
        setLoading(false);
    };

    const handleSearch = async () => {
        setLoading(true);
        const data = await searchMeals(query);
        setMeals(data);
        setLoading(false);
    }

    const displayedMeals = viewMode === 'favorites' ? favorites : meals;

    const renderCategory = ({ item }) => (
        <TouchableOpacity
            style={[
                styles.categoryItem,
                activeCategory === item.strCategory && styles.activeCategoryItem,
            ]}
            onPress={() => {
                setQuery('');
                setViewMode('all');
                setActiveCategory(item.strCategory);
            }}
        >
            <Text
                style={[
                    styles.categoryText,
                    activeCategory === item.strCategory && styles.activeCategoryText,
                ]}
            >
                {item.strCategory}
            </Text>
            {activeCategory === item.strCategory && <View style={styles.activeDot} />}
        </TouchableOpacity>
    );

    const renderMeal = ({ item, index }) => (
        <Animated.View
            entering={FadeInDown.delay(index * 50).springify()}
            layout={Layout.springify()}
            style={styles.mealCardWrapper}
        >
            <TouchableOpacity
                style={styles.mealCard}
                onPress={() => navigation.navigate('MealDetail', { mealId: item.idMeal })}
            >
                <Image source={{ uri: item.strMealThumb }} style={styles.mealImage} />
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.95)']}
                    style={styles.gradientOverlay}
                >
                    <Text style={styles.mealName} numberOfLines={2}>
                        {item.strMeal}
                    </Text>
                </LinearGradient>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Recipes</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity
                            style={[styles.favIcon, { marginRight: SPACING.s }]}
                            onPress={() => navigation.navigate('ShoppingList')}
                        >
                            <Ionicons name="cart-outline" size={28} color={COLORS.white} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.favIcon}
                            onPress={() => setViewMode(viewMode === 'all' ? 'favorites' : 'all')}
                        >
                            <Ionicons
                                name={viewMode === 'favorites' ? "heart" : "heart-outline"}
                                size={28}
                                color={viewMode === 'favorites' ? COLORS.primary : COLORS.white}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="What do you want to cook?"
                        placeholderTextColor={COLORS.textSecondary}
                        value={query}
                        onChangeText={setQuery}
                    />
                    <TouchableOpacity onPress={async () => {
                        setLoading(true);
                        const randomMeal = await import('../api/api').then(mod => mod.getRandomMeal());
                        setLoading(false);
                        if (randomMeal) navigation.navigate('MealDetail', { mealId: randomMeal.idMeal });
                    }}>
                        <Ionicons name="dice-outline" size={24} color={COLORS.primary} style={{ marginLeft: SPACING.s }} />
                    </TouchableOpacity>
                </View>

                {viewMode === 'all' && (
                    <View style={styles.categoriesContainer}>
                        <FlatList
                            data={categories}
                            renderItem={renderCategory}
                            keyExtractor={(item) => item.idCategory}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: SPACING.m }}
                        />
                    </View>
                )}

                <View style={styles.mealsContainer}>
                    {viewMode === 'favorites' && favorites.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Ionicons name="heart-dislike-outline" size={60} color={COLORS.textSecondary} />
                            <Text style={styles.emptyStateText}>No favorites yet</Text>
                        </View>
                    ) : (
                        <>
                            {loading ? (
                                <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 50 }} />
                            ) : (
                                <FlatList
                                    data={displayedMeals}
                                    renderItem={renderMeal}
                                    keyExtractor={(item) => item.idMeal}
                                    numColumns={2}
                                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                                    showsVerticalScrollIndicator={false}
                                    contentContainerStyle={{ paddingBottom: 100 }}
                                />
                            )}
                        </>
                    )}
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: SPACING.m,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    greeting: {
        fontSize: 34,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: -1,
    },
    favIcon: {
        padding: SPACING.s,
        backgroundColor: COLORS.card,
        borderRadius: 12,
    },
    searchContainer: {
        marginHorizontal: SPACING.m,
        marginBottom: SPACING.l,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        borderRadius: 20,
        paddingHorizontal: SPACING.m,
        height: 50,
    },
    searchIcon: {
        marginRight: SPACING.s,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.white,
        height: '100%',
    },
    categoriesContainer: {
        marginBottom: SPACING.l,
    },
    categoryItem: {
        marginRight: SPACING.l,
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryText: {
        color: COLORS.textSecondary,
        fontSize: 16,
        fontWeight: '600',
    },
    activeCategoryText: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    activeDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.primary,
        marginTop: 4,
    },
    mealsContainer: {
        flex: 1,
        paddingHorizontal: SPACING.m,
    },
    mealCardWrapper: {
        width: CARD_WIDTH,
        marginBottom: SPACING.m,
    },
    mealCard: {
        borderRadius: 24,
        overflow: 'hidden',
        height: 250,
        backgroundColor: COLORS.card,
    },
    mealImage: {
        width: '100%',
        height: '100%',
        opacity: 0.9,
    },
    gradientOverlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 150,
        justifyContent: 'flex-end',
        padding: SPACING.m,
    },
    mealName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: SPACING.xs,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyStateText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginTop: SPACING.m,
    }
});
