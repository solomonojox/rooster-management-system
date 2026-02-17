import { View, ScrollView, StyleSheet, Animated, RefreshControl } from 'react-native'
import { useState, useEffect, useRef } from 'react'
import TimeColumn from './TimeColumn'
import ShiftCard from './ShiftCard'
import CurrentTimeIndicator from './CurrentTimeIndicator'
import RoomSelector from './Roomselector'
import { useShiftStore } from '@/store/useShiftStore'

const ROOMS = ['Room1', 'Room2', 'Room3', 'Room4']

interface Props {
    selectedDate: Date
}

const START_HOUR = 8
const END_HOUR = 21
const SLOT_HEIGHT = 80

const TOTAL_SLOTS = (END_HOUR - START_HOUR) * 2
const TIMELINE_HEIGHT = TOTAL_SLOTS * SLOT_HEIGHT

const SKELETON_CARDS = [
    { top: 0, height: 120 },
    { top: 160, height: 80 },
    { top: 280, height: 160 },
    { top: 480, height: 100 },
]

function SkeletonLoader() {
    const shimmer = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(shimmer, { toValue: 1, duration: 900, useNativeDriver: true }),
                Animated.timing(shimmer, { toValue: 0, duration: 900, useNativeDriver: true }),
            ])
        ).start()
    }, [shimmer])

    const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] })

    return (
        <View style={sk.wrapper}>
            <View style={sk.roomSkeleton} />

            <View style={sk.row}>
                <View style={sk.timeCol}>
                    {Array.from({ length: 7 }).map((_, i) => (
                        <Animated.View key={i} style={[sk.timeSlot, { opacity }]} />
                    ))}
                </View>

                <View style={sk.cards}>
                    {SKELETON_CARDS.map((card, i) => (
                        <Animated.View
                            key={i}
                            style={[
                                sk.card,
                                { top: card.top, height: card.height, opacity },
                            ]}
                        >
                            <View style={sk.cardAccent} />
                            <View style={sk.cardBody}>
                                <View style={sk.cardLine} />
                                <View style={[sk.cardLine, sk.cardLineShort]} />
                                <View style={sk.cardAvatar} />
                            </View>
                        </Animated.View>
                    ))}
                </View>
            </View>
        </View>
    )
}

export default function Timeline({ selectedDate }: Props) {
    const [currentTime, setCurrentTime] = useState(new Date())
    const [selectedRoom, setSelectedRoom] = useState(ROOMS[0])

    const { shifts, fetchShifts, loading } = useShiftStore()

    useEffect(() => {
        fetchShifts()
    }, [fetchShifts])

    const getIndicatorPosition = () => {
        const totalMinutes = currentTime.getHours() * 60 + currentTime.getMinutes()
        const startMinutes = START_HOUR * 60
        const endMinutes = END_HOUR * 60
        if (totalMinutes < startMinutes || totalMinutes > endMinutes) return null
        const minutesFromStart = totalMinutes - startMinutes
        const pixelsPerMinute = SLOT_HEIGHT / 30
        return minutesFromStart * pixelsPerMinute
    }

    const timeToMinutes = (time: string) => {
        const [hours, minutes] = time.split(':').map(Number)
        return hours * 60 + minutes
    }

    const getShiftLayout = (start: string, end: string) => {
        const startMinutes = timeToMinutes(start)
        const endMinutes = timeToMinutes(end)
        const timelineStart = START_HOUR * 60
        const top = (startMinutes - timelineStart) * (SLOT_HEIGHT / 30)
        const height = (endMinutes - startMinutes) * (SLOT_HEIGHT / 30)
        return { top, height }
    }

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const shiftsForSelectedDate = shifts.filter((shift) => {
        const selectedISO = selectedDate.toISOString().split('T')[0]
        return shift.date === selectedISO
    })

    const filteredShifts = shiftsForSelectedDate.filter(
        (shift) => shift.room === selectedRoom
    )

    const indicatorPosition = getIndicatorPosition()

    if (loading) return <SkeletonLoader />

    return (
        <View style={styles.wrapper}>
            <RoomSelector
                rooms={ROOMS}
                selectedRoom={selectedRoom}
                onSelectRoom={setSelectedRoom}
            />

            <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchShifts} />}>
                <View style={styles.row}>
                    <TimeColumn />
                    <View style={styles.content}>
                        {indicatorPosition !== null && (
                            <View
                                style={{
                                    position: 'absolute',
                                    top: indicatorPosition,
                                    left: 0,
                                    right: 0,
                                    zIndex: 20,
                                }}
                            >
                                <CurrentTimeIndicator />
                            </View>
                        )}
                        {filteredShifts.map((shift) => {
                            const { top, height } = getShiftLayout(shift.start, shift.end)
                            return (
                                <View
                                    key={shift._id}
                                    style={{
                                        position: 'absolute',
                                        top,
                                        left: 0,
                                        right: 0,
                                        height,
                                    }}
                                >
                                    <ShiftCard shift={shift} />
                                </View>
                            )
                        })}
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingHorizontal: 5,
    },
    row: {
        flexDirection: 'row',
        position: 'relative',
    },
    content: {
        flex: 1,
        paddingLeft: 12,
        position: 'relative',
        height: TIMELINE_HEIGHT,
    },
})

const sk = StyleSheet.create({
    wrapper: {
        flex: 1,
        paddingHorizontal: 10,
    },
    roomSkeleton: {
        height: 44,
        borderRadius: 12,
        backgroundColor: '#EDEDF5',
        marginBottom: 16,
        marginHorizontal: 4,
    },
    row: {
        flexDirection: 'row',
        flex: 1,
    },
    timeCol: {
        width: 48,
        gap: 24,
        paddingTop: 4,
    },
    timeSlot: {
        height: 14,
        borderRadius: 6,
        backgroundColor: '#EDEDF5',
        marginRight: 8,
    },
    cards: {
        flex: 1,
        position: 'relative',
        height: 640,
    },
    card: {
        position: 'absolute',
        left: 0,
        right: 0,
        borderRadius: 14,
        backgroundColor: '#F0F0F8',
        flexDirection: 'row',
        overflow: 'hidden',
    },
    cardAccent: {
        width: 5,
        backgroundColor: '#DDDDE8',
        borderTopLeftRadius: 14,
        borderBottomLeftRadius: 14,
    },
    cardBody: {
        flex: 1,
        padding: 12,
        gap: 8,
        justifyContent: 'center',
    },
    cardLine: {
        height: 12,
        borderRadius: 6,
        backgroundColor: '#DDDDE8',
        width: '70%',
    },
    cardLineShort: {
        width: '45%',
    },
    cardAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#DDDDE8',
        marginTop: 4,
    },
})