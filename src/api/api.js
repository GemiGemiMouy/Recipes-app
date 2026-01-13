import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

const api = axios.create({
    baseURL: BASE_URL,
});

export const searchMeals = async (query) => {
    try {
        const response = await api.get(`/search.php?s=${query}`);
        return response.data.meals || [];
    } catch (error) {
        console.error('Error searching meals:', error);
        return [];
    }
};

export const getCategories = async () => {
    try {
        const response = await api.get('/categories.php');
        return response.data.categories || [];
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
};

export const filterByCategory = async (category) => {
    try {
        const response = await api.get(`/filter.php?c=${category}`);
        return response.data.meals || [];
    } catch (error) {
        console.error('Error filtering by category:', error);
        return [];
    }
}


export const getMealById = async (id) => {
    try {
        const response = await api.get(`/lookup.php?i=${id}`);
        return response.data.meals ? response.data.meals[0] : null;
    } catch (error) {
        console.error('Error getting meal details:', error);
        return null;
    }
};

export const getRandomMeal = async () => {
    try {
        const response = await api.get('/random.php');
        return response.data.meals ? response.data.meals[0] : null;
    } catch (error) {
        console.error('Error getting random meal:', error);
        return null;
    }
};
