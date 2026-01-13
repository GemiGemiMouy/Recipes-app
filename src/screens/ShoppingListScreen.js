import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInRight, Layout } from 'react-native-reanimated';

import { COLORS, SPACING, FONTS, SHADOWS } from '../constants/theme';
import { ShoppingListContext } from '../context/ShoppingListContext';
import { useNavigation } from '@react-navigation/native';

export default function ShoppingListScreen() {
    const { shoppingList, toggleItem, removeItem, clearList } = useContext(ShoppingListContext);
    const navigation = useNavigation();

    const renderItem = ({ item, index }) => (
        <Animated.View
            entering={FadeInRight.delay(index * 50)}
            layout={Layout.springify()}
            style={styles.itemWrapper}
        >
            <TouchableOpacity
                style={[styles.itemCard, item.checked && styles.itemCardChecked]}
                onPress={() => toggleItem(item.id)}
            >
                <View style={[styles.checkbox, item.checked && styles.checkboxChecked]}>
                    {item.checked && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={[styles.itemName, item.checked && styles.itemNameChecked]}>
                        {item.measure} {item.name}
                    </Text>
                </View>
                <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteButton}>
                    <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                </TouchableOpacity>
            </TouchableOpacity>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Shopping List</Text>
                    <TouchableOpacity onPress={clearList} style={styles.clearButton}>
                        <Ionicons name="trash-bin" size={20} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                {shoppingList.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="cart-outline" size={80} color={COLORS.textSecondary} />
                        <Text style={styles.emptyText}>Your list is empty</Text>
                        <Text style={styles.emptySubText}>Add ingredients from recipes!</Text>
                    </View>
                ) : (
                    <FlatList
                        data={shoppingList}
                        renderItem={renderItem}
                        keyExtractor={item => item.id}
                        contentContainerStyle={{ padding: SPACING.m }}
                        showsVerticalScrollIndicator={false}
                    />
                )}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.m,
    },
    backButton: {
        padding: SPACING.s,
        backgroundColor: COLORS.card,
        borderRadius: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.white,
    },
    clearButton: {
        padding: SPACING.s,
        backgroundColor: 'rgba(255, 75, 43, 0.1)',
        borderRadius: 12,
    },
    itemWrapper: {
        marginBottom: SPACING.m,
    },
    itemCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        padding: SPACING.m,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    itemCardChecked: {
        opacity: 0.6,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: COLORS.primary,
        marginRight: SPACING.m,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: COLORS.primary,
    },
    itemName: {
        fontSize: 16,
        color: COLORS.white,
        fontWeight: '500',
    },
    itemNameChecked: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
    deleteButton: {
        padding: SPACING.s,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.white,
        marginTop: SPACING.m,
    },
    emptySubText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: SPACING.xs,
    }
});
