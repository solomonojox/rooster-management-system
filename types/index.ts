export interface User {
    id: string;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    avatar?: string;
    role: 'doctor' | 'nurse' | 'admin';
}

export interface Shift {
    id: string;
    title: string;
    startTime: string; // ISO string
    endTime: string; // ISO string
    room: string;
    description?: string;
    service?: string;
    location?: string;
    assignedUsers: ShiftAssignment[];
    notices: Notice[];
    date: string; // ISO date string
}

export interface ShiftAssignment {
    user: User;
    startTime: string; // ISO string
    endTime: string; // ISO string
}

export interface Notice {
    id: string;
    user: User;
    message: string;
    timestamp: string; // ISO string
    timeAgo: string;
}

export interface Publication {
    id: string;
    title: string;
    description: string;
    image: string;
    author: User;
    publishedAt: string; // ISO string
    readTime: string;
    tags: string[];
}

export interface CalendarDay {
    date: Date;
    day: number;
    dayName: string;
    isToday: boolean;
    isSelected: boolean;
    hasShifts: boolean;
}

// Navigation Types
export type RootStackParamList = {
    MainTabs: undefined;
    ShiftDetails: { shiftId: string };
};

export type MainTabParamList = {
    Home: undefined;
    Rooster: undefined;
    Publications: undefined;
    Profile: undefined;
};