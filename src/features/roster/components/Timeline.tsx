import { View, ScrollView, StyleSheet, Text } from 'react-native'
import { useState, useEffect } from 'react'
import TimeColumn from './TimeColumn'
import ShiftCard from './ShiftCard'
import CurrentTimeIndicator from './CurrentTimeIndicator'
import RoomSelector from './Roomselector'
// import { mockShifts } from './mockShifts'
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

export default function Timeline({ selectedDate }: Props) {
    const [currentTime, setCurrentTime] = useState(new Date())
    const [selectedRoom, setSelectedRoom] = useState(ROOMS[0])

    const { shifts, fetchShifts, loading } = useShiftStore()

    useEffect(() => {
        fetchShifts()
    }, [fetchShifts])

    const getIndicatorPosition = () => {
        const totalMinutes =
            currentTime.getHours() * 60 + currentTime.getMinutes()

        const startMinutes = START_HOUR * 60
        const endMinutes = END_HOUR * 60

        if (totalMinutes < startMinutes || totalMinutes > endMinutes)
            return null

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


    // Update current time every minute
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const shiftsForSelectedDate = shifts.filter((shift) => {
        const selectedISO = selectedDate.toISOString().split('T')[0]
        return shift.date === selectedISO
    })

    // Filter shifts by selected room
    const filteredShifts = shiftsForSelectedDate.filter(
        (shift) => shift.room === selectedRoom
    )
    const indicatorPosition = getIndicatorPosition()

    if (loading) return <Text>Loading...</Text>

    return (
        <View style={styles.wrapper}>
            {/* Room Dropdown */}
            <RoomSelector
                rooms={ROOMS}
                selectedRoom={selectedRoom}
                onSelectRoom={setSelectedRoom}
            />

            {/* Timeline */}
            <ScrollView style={styles.container}>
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
        paddingHorizontal: 5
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
