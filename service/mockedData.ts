import { User, Shift, Publication } from '@/types';

// Mock Users
export const mockUsers: { [key: string]: User } = {
    omar: {
        id: '1',
        firstName: 'Omar',
        lastName: 'r.',
        fullName: 'Omar r.',
        email: 'omar@hospital.com',
        role: 'doctor',
    },
    elijah: {
        id: '2',
        firstName: 'Elijah',
        lastName: 'a.',
        fullName: 'Elijah a.',
        email: 'elijah@hospital.com',
        role: 'doctor',
    },
    elijahO: {
        id: '3',
        firstName: 'Elijah',
        lastName: 'Oyindamola',
        fullName: 'Elijah Oyindamola',
        email: 'elijah.o@hospital.com',
        role: 'doctor',
    },
};

// Mock Shifts
export const mockShifts: Shift[] = [
    {
        id: '1',
        title: 'OctendedientsShift',
        startTime: '2024-01-18T08:30:00Z',
        endTime: '2024-01-18T09:00:00Z',
        room: 'Room1',
        description: 'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over',
        service: 'Ochtend 8:00-12:00',
        location: 'Kamers',
        date: '2024-01-18',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-01-18T12:00:00Z',
                endTime: '2024-01-18T20:00:00Z',
            },
        ],
        notices: [
            {
                id: 'n1',
                user: mockUsers.omar,
                message: 'Medewerker is medisch toegewezen a...',
                timestamp: '2024-01-18T08:00:00Z',
                timeAgo: '2 min geleden',
            },
            {
                id: 'n2',
                user: mockUsers.omar,
                message: 'Medewerker is medisch toegewezen a...',
                timestamp: '2024-01-18T08:00:00Z',
                timeAgo: '2 min geleden',
            },
        ],
    },
    {
        id: '2',
        title: 'OctendedientsShift',
        startTime: '2024-01-18T09:00:00Z',
        endTime: '2024-01-18T09:30:00Z',
        room: 'Room1',
        date: '2024-01-18',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-01-18T12:00:00Z',
                endTime: '2024-01-18T20:00:00Z',
            },
        ],
        notices: [],
    },
    {
        id: '3',
        title: 'OctendedientsShift',
        startTime: '2024-01-18T09:30:00Z',
        endTime: '2024-01-18T10:00:00Z',
        room: 'Room1',
        date: '2024-01-18',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-01-18T12:00:00Z',
                endTime: '2024-01-18T20:00:00Z',
            },
        ],
        notices: [],
    },
    {
        id: '4',
        title: 'OctendedientsShift',
        startTime: '2024-01-18T10:00:00Z',
        endTime: '2024-01-18T10:30:00Z',
        room: 'Room1',
        date: '2024-01-18',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-01-18T12:00:00Z',
                endTime: '2024-01-18T20:00:00Z',
            },
        ],
        notices: [],
    },
    {
        id: '5',
        title: 'OctendedientsShift',
        startTime: '2024-01-18T10:30:00Z',
        endTime: '2024-01-18T11:00:00Z',
        room: 'Room1',
        date: '2024-01-18',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-01-18T12:00:00Z',
                endTime: '2024-01-18T20:00:00Z',
            },
        ],
        notices: [],
    },
    // Shift for detailed view (Feb 10, 2024)
    {
        id: '6',
        title: 'Morning Consultation',
        startTime: '2024-02-10T08:00:00Z',
        endTime: '2024-02-10T12:00:00Z',
        room: 'Room1',
        description: 'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over',
        service: 'Ochtend 8:00-12:00',
        location: 'Kamers',
        date: '2024-02-10',
        assignedUsers: [
            {
                user: mockUsers.omar,
                startTime: '2024-02-10T04:00:00Z',
                endTime: '2024-02-10T08:00:00Z',
            },
            {
                user: mockUsers.elijah,
                startTime: '2024-02-10T08:00:00Z',
                endTime: '2024-02-10T12:00:00Z',
            },
        ],
        notices: [
            {
                id: 'n3',
                user: mockUsers.omar,
                message: 'Medewerker is medisch toegewezen a...',
                timestamp: '2024-02-10T06:00:00Z',
                timeAgo: '2 min geleden',
            },
            {
                id: 'n4',
                user: mockUsers.omar,
                message: 'Medewerker is medisch toegewezen a...',
                timestamp: '2024-02-10T06:00:00Z',
                timeAgo: '2 min geleden',
            },
        ],
    },
];

// Mock Publications
export const mockPublications: Publication[] = [
    {
        id: '1',
        title: 'Vaccine hesitancy trends',
        description: 'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400',
        author: mockUsers.elijahO,
        publishedAt: '2022-01-20T00:00:00Z',
        readTime: '3mins',
        tags: ['Covid', 'Vaccine'],
    },
    {
        id: '2',
        title: 'Vaccine hesitancy trends',
        description: 'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
        image: 'https://images.unsplash.com/photo-584036561566-baf8f5f1b144?w=400',
        author: mockUsers.elijahO,
        publishedAt: '2022-01-20T00:00:00Z',
        readTime: '3mins',
        tags: ['Covid', 'Vaccine'],
    },
];

// API Mock Service
export const apiService = {
    async getShifts(): Promise<Shift[]> {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        return mockShifts;
    },

    async getShiftById(id: string): Promise<Shift | undefined> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return mockShifts.find((shift) => shift.id === id);
    },

    async getPublications(): Promise<Publication[]> {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return mockPublications;
    },

    async getCurrentUser(): Promise<User> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return mockUsers.omar;
    },
};