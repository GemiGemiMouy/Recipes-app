import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ShoppingListContext = createContext();

export const ShoppingListProvider = ({ children }) => {
    const [shoppingList, setShoppingList] = useState([]);

    useEffect(() => {
        loadList();
    }, []);

    const loadList = async () => {
        try {
            const storedList = await AsyncStorage.getItem('shoppingList');
            if (storedList) {
                setShoppingList(JSON.parse(storedList));
            }
        } catch (error) {
            console.error('Failed to load shopping list:', error);
        }
    };

    const saveList = async (newList) => {
        try {
            await AsyncStorage.setItem('shoppingList', JSON.stringify(newList));
        } catch (error) {
            console.error('Failed to save shopping list:', error);
        }
    };

    const addItem = (item) => {
        // Avoid duplicates based on name
        if (shoppingList.some(i => i.name === item.name)) return;

        const newList = [...shoppingList, { ...item, checked: false, id: Date.now().toString() + Math.random() }];
        setShoppingList(newList);
        saveList(newList);
    };

    const toggleItem = (id) => {
        const newList = shoppingList.map(item =>
            item.id === id ? { ...item, checked: !item.checked } : item
        );
        setShoppingList(newList);
        saveList(newList);
    };

    const removeItem = (id) => {
        const newList = shoppingList.filter(item => item.id !== id);
        setShoppingList(newList);
        saveList(newList);
    };

    const clearList = () => {
        setShoppingList([]);
        saveList([]);
    }

    return (
        <ShoppingListContext.Provider value={{ shoppingList, addItem, toggleItem, removeItem, clearList }}>
            {children}
        </ShoppingListContext.Provider>
    );
};
