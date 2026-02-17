// TimeColumn.js
import { View, Text, StyleSheet } from 'react-native'

const START_HOUR = 8
const END_HOUR = 21
const SLOT_HEIGHT = 80

export default function TimeColumn() {
    const times = []
    for (let hour = START_HOUR; hour <= END_HOUR; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            if (hour === END_HOUR && minute > 0) continue
            times.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`)
        }
    }

    return (
        <View style={styles.container}>
            {times.map((time, index) => (
                <View key={index} style={[styles.timeSlot, { height: SLOT_HEIGHT }]}>
                    <Text style={styles.timeText}>{time}</Text>
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: 40,
    },
    timeSlot: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 4,
    },
    timeText: {
        fontSize: 12,
        color: '#666',
    },
})