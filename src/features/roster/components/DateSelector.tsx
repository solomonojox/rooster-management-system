import { ScrollView, Text, View, TouchableOpacity, StyleSheet } from 'react-native'
import { colors } from '@/src/shared/theme/colors'
import { useState, useEffect } from 'react'
import { mockShifts } from './mockShifts'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function generateWeekDates(): { day: string; date: number; fullDate: Date }[] {
    const today = new Date()
    const result = []
    for (let i = -3; i <= 3; i++) {
        const d = new Date(today)
        d.setDate(today.getDate() + i)
        result.push({
            day: DAY_LABELS[d.getDay()],
            date: d.getDate(),
            fullDate: d,
        })
    }
    return result
}

const hasShiftForDate = (date: Date): boolean => {
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    const isoDate = `${yyyy}-${mm}-${dd}`

    return mockShifts.some((shift) => shift.date === isoDate)
}

interface Props {
    selectedDate: Date
    onDateChange: (date: Date) => void
}

export default function DateSelector({ onDateChange, selectedDate }: Props) {
    const [dates, setDates] = useState(generateWeekDates())

    useEffect(() => {
        const now = new Date()
        const msUntilMidnight =
            new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime()

        const timeout = setTimeout(() => {
            setDates(generateWeekDates())
            const interval = setInterval(() => {
                setDates(generateWeekDates())
            }, 24 * 60 * 60 * 1000)
            return () => clearInterval(interval)
        }, msUntilMidnight)

        return () => clearTimeout(timeout)
    }, [])

    const today = new Date()

    const handleSelect = (item: { date: number; fullDate: Date }) => {
        onDateChange(item.fullDate)
    }

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
            style={styles.scroll}
        >
            {dates.map((item) => {
                const isSelected = item.fullDate.toDateString() === selectedDate.toDateString()
                const isToday =
                    item.date === today.getDate() &&
                    item.fullDate.getMonth() === today.getMonth() &&
                    item.fullDate.getFullYear() === today.getFullYear()
                const hasShift = hasShiftForDate(item.fullDate)

                return (
                    <TouchableOpacity
                        key={item.fullDate.toISOString()}
                        style={styles.item}
                        onPress={() => handleSelect(item)}
                        activeOpacity={0.7}
                    >
                        {/* 1️⃣ Date number inside circle */}
                        <View
                            style={[
                                styles.dateCircle,
                                isSelected && styles.dateCircleSelected,
                                isToday && !isSelected && styles.dateCircleToday,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.dateText,
                                    isSelected && styles.dateTextSelected,
                                    isToday && !isSelected && styles.dateTextToday,
                                ]}
                            >
                                {item.date}
                            </Text>
                        </View>

                        {/* 2️⃣ Day label below circle */}
                        <Text
                            style={[
                                styles.dayLabel,
                                isSelected && styles.dayLabelSelected,
                                isToday && !isSelected && styles.dayLabelToday,
                            ]}
                        >
                            {item.day}
                        </Text>

                        {/* 3️⃣ Dot — only shown when a shift exists on this date */}
                        <View style={styles.dotWrapper}>
                            {hasShift && (
                                <View
                                    style={[
                                        styles.dot,
                                        isSelected && styles.dotSelected,
                                    ]}
                                />
                            )}
                        </View>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 0,
    },
    container: {
        // paddingHorizontal: 2,
        paddingVertical: 12,
        alignItems: 'center',
    },

    item: {
        alignItems: 'center',
        marginHorizontal: 8,
        width: 44,
    },

    dateCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: 'transparent',
    },
    dateCircleSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    dateCircleToday: {
        borderColor: colors.primary,
        borderWidth: 2,
    },

    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#444466',
    },
    dateTextSelected: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    dateTextToday: {
        color: colors.primary,
        fontWeight: '700',
    },

    dayLabel: {
        fontSize: 11,
        color: '#8A8A9E',
        marginTop: 5,
        fontWeight: '500',
    },
    dayLabelSelected: {
        color: colors.primary,
        fontWeight: '700',
    },
    dayLabelToday: {
        color: colors.primary,
    },

    dotWrapper: {
        height: 8,
        marginTop: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.primary,
    },
    dotSelected: {
        backgroundColor: '#FFFFFF',
    },
})