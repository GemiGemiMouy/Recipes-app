import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        loadFavorites();
    }, []);

    const loadFavorites = async () => {
        try {
            const storedFavorites = await AsyncStorage.getItem('favorites');
            if (storedFavorites) {
                setFavorites(JSON.parse(storedFavorites));
            }
        } catch (error) {
            console.error('Failed to load favorites:', error);
        }
    };

    const saveFavorites = async (newFavorites) => {
        try {
            await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
        } catch (error) {
            console.error('Failed to save favorites:', error);
        }
    };

    const addFavorite = (meal) => {
        const newFavorites = [...favorites, meal];
        setFavorites(newFavorites);
        saveFavorites(newFavorites);
    };

    const removeFavorite = (idMeal) => {
        const newFavorites = favorites.filter((meal) => meal.idMeal !== idMeal);
        setFavorites(newFavorites);
        saveFavorites(newFavorites);
    };

    const isFavorite = (idMeal) => {
        return favorites.some((meal) => meal.idMeal === idMeal);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};
