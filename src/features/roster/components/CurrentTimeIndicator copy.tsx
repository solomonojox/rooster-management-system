import { useEffect, useState } from 'react'
import { View, StyleSheet, Text } from 'react-native'

const START_HOUR = 8
const START_MINUTE = 30
const END_HOUR = 21
const SLOT_HEIGHT = 80

function calculateTopPosition(currentTime: Date): number {
    const hours = currentTime.getHours()
    const minutes = currentTime.getMinutes()

    const startTotalMinutes = START_HOUR * 60 + START_MINUTE
    const currentTotalMinutes = hours * 60 + minutes
    const minutesFromStart = currentTotalMinutes - startTotalMinutes

    const pixelsPerMinute = SLOT_HEIGHT / 30

    return Math.max(0, minutesFromStart * pixelsPerMinute)
}

export default function CurrentTimeIndicator() {
    const [topPosition, setTopPosition] = useState(0)

    useEffect(() => {
        setTopPosition(calculateTopPosition(new Date()))

        const interval = setInterval(() => {
            const now = new Date()
            const newPosition = calculateTopPosition(now)

            if (newPosition !== topPosition) {
                setTopPosition(newPosition)
            }
        }, 60000)

        return () => clearInterval(interval)
    }, [topPosition])

    const now = new Date()
    const hours = now.getHours()
    const minutes = now.getMinutes()
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

    if (hours < START_HOUR || hours >= END_HOUR) {
        return null
    }

    return (
        <View style={[styles.container, { top: topPosition }]}>
            <View style={styles.dotContainer}>
                <View style={styles.dot} />
                <View style={styles.timeText}>
                    <Text style={styles.timeLabel}>{timeString}</Text>
                </View>
            </View>
            <View style={styles.line} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 10,
    },
    dotContainer: {
        width: 70,
        alignItems: 'center',
        position: 'relative',
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#6C63FF',
    },
    timeText: {
        position: 'absolute',
        left: 15,
        top: -8,
    },
    timeLabel: {
        fontSize: 10,
        color: '#6C63FF',
    },
    line: {
        flex: 1,
        height: 2,
        backgroundColor: '#6C63FF',
        marginRight: 12,
    },

    
    currentTimeIndicator: {
        position: 'absolute',
        left: -8,
        top: 20,
        zIndex: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    currentTimeDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#6366F1',
    },
    currentTimeLine: {
        height: 2,
        flex: 1,
        backgroundColor: '#6366F1',
        width: 300,
    },
})