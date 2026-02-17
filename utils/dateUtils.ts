import { format, isToday, isSameDay, addDays, startOfWeek, parseISO } from 'date-fns';

export const formatTime = (dateString: string): string => {
    const date = parseISO(dateString);
    return format(date, 'HH:mm');
};

export const formatTimeRange = (start: string, end: string): string => {
    return `${formatTime(start)} - ${formatTime(end)}`;
};

export const formatDate = (dateString: string, formatStr: string = 'dd-MM-yyyy'): string => {
    const date = parseISO(dateString);
    return format(date, formatStr);
};

export const formatShortDate = (date: Date): string => {
    return format(date, 'd');
};

export const formatDayName = (date: Date): string => {
    return format(date, 'EEE');
};

export const formatMonthYear = (date: Date): string => {
    return format(date, 'MMMM, yyyy');
};

export const isTodayDate = (date: Date): boolean => {
    return isToday(date);
};

export const isSameDayDates = (date1: Date, date2: Date): boolean => {
    return isSameDay(date1, date2);
};

export const getWeekDays = (date: Date): Date[] => {
    const start = startOfWeek(date, { weekStartsOn: 1 }); // Monday
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

export const getTimeAgo = (dateString: string): string => {
    const date = parseISO(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes === 1) return '1 min geleden';
    if (diffInMinutes < 60) return `${diffInMinutes} min geleden`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours === 1) return '1 uur geleden';
    if (diffInHours < 24) return `${diffInHours} uur geleden`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return '1 dag geleden';
    return `${diffInDays} dagen geleden`;
};

export const parseISOToDate = (dateString: string): Date => {
    return parseISO(dateString);
};

export const dateToISO = (date: Date): string => {
    return date.toISOString();
};