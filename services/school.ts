import axios from 'axios';

// Define the School interface based on backend model
export interface School {
    id: string;
    name: string;
    slug: string;
    logo?: string;
    address?: string;
}

// Mock data for initial development/fallback
const MOCK_SCHOOLS: School[] = [
    {
        id: '1',
        name: 'Knowledge Academy',
        slug: 'knowledge-academy',
        address: '123 Education Lane, Springfield',
        logo: 'https://via.placeholder.com/150/3b82f6/FFFFFF?text=KA'
    },
    {
        id: '2',
        name: 'Springfield High',
        slug: 'springfield-high',
        address: '742 Evergreen Terrace',
        logo: 'https://via.placeholder.com/150/ef4444/FFFFFF?text=SH'
    },
    {
        id: '3',
        name: 'Westside Elementary',
        slug: 'westside-elementary',
        address: '456 West St',
        logo: 'https://via.placeholder.com/150/10b981/FFFFFF?text=WE'
    }
];

// Base URL would typically come from environment variables
const API_URL = 'http://localhost:8000/api/schools/';

export const searchSchools = async (query: string): Promise<School[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!query) return [];

    // Filter mock data
    const lowerQuery = query.toLowerCase();
    return MOCK_SCHOOLS.filter(school => 
        school.name.toLowerCase().includes(lowerQuery) || 
        school.slug.toLowerCase().includes(lowerQuery)
    );

    // TODO: Uncomment when backend is ready
    // const response = await axios.get(`${API_URL}?search=${query}`);
    // return response.data;
};

export const getSchoolBySlug = async (slug: string): Promise<School | undefined> => {
     // Simulate API delay
     await new Promise(resolve => setTimeout(resolve, 300));
     
     return MOCK_SCHOOLS.find(s => s.slug === slug);
};
