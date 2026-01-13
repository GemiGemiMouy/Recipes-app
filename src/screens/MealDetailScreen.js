import React, { useEffect, useState, useContext } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator, TouchableOpacity, Linking, Share, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

import { COLORS, SPACING, FONTS, SHADOWS } from '../constants/theme';
import { getMealById } from '../api/api';
import { FavoritesContext } from '../context/FavoritesContext';
import { ShoppingListContext } from '../context/ShoppingListContext';

const { width } = Dimensions.get('window');

export default function MealDetailScreen({ route }) {
    const { mealId } = route.params;
    const navigation = useNavigation();
    const { isFavorite, addFavorite, removeFavorite } = useContext(FavoritesContext);
    const { addItem } = useContext(ShoppingListContext);

    const [meal, setMeal] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMealDetails();
    }, [mealId]);

    const fetchMealDetails = async () => {
        const data = await getMealById(mealId);
        setMeal(data);
        setLoading(false);
    };

    const toggleFavorite = () => {
        if (isFavorite(meal.idMeal)) {
            removeFavorite(meal.idMeal);
        } else {
            addFavorite(meal);
        }
    }

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out this recipe for ${meal.strMeal}! I found it on the Recipe Finder App.`,
                url: meal.strYoutube,
            });
        } catch (error) {
            alert(error.message);
        }
    };

    const openYoutube = () => {
        if (meal.strYoutube) {
            Linking.openURL(meal.strYoutube);
        }
    }

    const addToShoppingList = (ingredient, measure) => {
        addItem({ name: ingredient, measure });
        // Could show a toast here
    }

    const addAllIngredients = () => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim()) {
                addItem({
                    name: meal[`strIngredient${i}`],
                    measure: meal[`strMeasure${i}`]
                });
            }
        }
        navigation.navigate('ShoppingList');
    }

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        )
    }

    if (!meal) {
        return (
            <View style={styles.container}>
                <Text style={{ color: COLORS.text }}>Meal not found</Text>
            </View>
        )
    }

    // Get ingredients
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim()) {
            ingredients.push({
                name: meal[`strIngredient${i}`],
                measure: meal[`strMeasure${i}`]
            })
        }
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
                    <LinearGradient
                        colors={['rgba(0,0,0,0.3)', 'transparent', COLORS.background]}
                        style={styles.gradientOverlay}
                    />
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.headerRow}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.title}>{meal.strMeal}</Text>
                            <Text style={styles.area}>{meal.strArea} • {meal.strCategory}</Text>
                        </View>
                        <TouchableOpacity onPress={toggleFavorite} style={styles.favButton}>
                            <Ionicons
                                name={isFavorite(meal.idMeal) ? "heart" : "heart-outline"}
                                size={28}
                                color={COLORS.primary}
                            />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.actionRow}>
                        {meal.strYoutube && (
                            <TouchableOpacity style={[styles.actionButton, styles.youtubeButton]} onPress={openYoutube}>
                                <Ionicons name="play" size={16} color="#FFF" />
                                <Text style={[styles.actionButtonText, { color: '#FFF' }]}>Watch Video</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                            <Ionicons name="share-outline" size={18} color="#FFF" />
                            <Text style={styles.actionButtonText}>Share</Text>
                        </TouchableOpacity>
                    </View>

                    <Animated.View entering={FadeInUp.delay(200)}>
                        <View style={styles.section}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.m }}>
                                <Text style={styles.sectionTitle}>Ingredients</Text>
                                <TouchableOpacity onPress={addAllIngredients}>
                                    <Text style={{ color: COLORS.primary, fontWeight: '700' }}>+ Add to List</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.ingredientsBox}>
                                {ingredients.map((ing, index) => (
                                    <View key={index} style={styles.ingredientRow}>
                                        <View style={styles.bullet} />
                                        <Text style={styles.ingredientText}>
                                            <Text style={{ fontWeight: '700', color: COLORS.white }}>{ing.measure}</Text> {ing.name}
                                        </Text>
                                        <TouchableOpacity
                                            style={{ marginLeft: 'auto' }}
                                            onPress={() => addToShoppingList(ing.name, ing.measure)}
                                        >
                                            <Ionicons name="add-circle-outline" size={20} color={COLORS.textSecondary} />
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Instructions</Text>
                            <Text style={styles.instructions}>{meal.strInstructions}</Text>
                        </View>
                    </Animated.View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    imageContainer: {
        height: 450,
        width: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
        opacity: 0.9,
    },
    gradientOverlay: {
        ...StyleSheet.absoluteFillObject,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: SPACING.l,
        marginTop: -60,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.l,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: SPACING.xs,
        letterSpacing: -0.5,
    },
    area: {
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    favButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionRow: {
        flexDirection: 'row',
        marginBottom: SPACING.xl,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 30,
        marginRight: SPACING.m,
    },
    youtubeButton: {
        backgroundColor: COLORS.primary, // Red/Orange
    },
    actionButtonText: {
        marginLeft: SPACING.s,
        fontWeight: '600',
        fontSize: 14,
        color: COLORS.white,
    },
    section: {
        marginBottom: SPACING.xl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.white,
        marginBottom: 0,
    },
    ingredientsBox: {
        backgroundColor: COLORS.card, // Glass
        padding: SPACING.m,
        borderRadius: 24,
    },
    ingredientRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
        paddingBottom: SPACING.s,
    },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        marginRight: SPACING.m,
    },
    ingredientText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        lineHeight: 24,
        flex: 1,
    },
    instructions: {
        fontSize: 16,
        color: COLORS.textSecondary,
        lineHeight: 28,
        letterSpacing: 0.2,
    },
});
