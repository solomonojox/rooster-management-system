import { View, Text, StyleSheet } from 'react-native'
import { HOUR_HEIGHT, START_HOUR, END_HOUR } from '../utils/timeUtils'
import { colors } from '@/src/shared/theme/colors'

export default function TimeGrid() {
    const hours = Array.from(
        { length: END_HOUR - START_HOUR },
        (_, i) => START_HOUR + i
    )

    return (
        <View style={styles.container}>
            {hours.map((hour) => (
                <View key={hour} style={styles.row}>
                    <Text style={styles.time}>{`${hour}:00`}</Text>
                    <View style={styles.line} />
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        width: 70,
    },
    row: {
        height: HOUR_HEIGHT,
    },
    time: {
        position: 'absolute',
        top: -6,
        fontSize: 12,
        color: colors.textSecondary,
    },
    line: {
        position: 'absolute',
        left: 50,
        right: 0,
        height: 1,
        backgroundColor: colors.border,
        top: 0,
    },
})
