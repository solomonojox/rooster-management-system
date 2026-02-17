import { View, Text, StyleSheet } from 'react-native'
import { colors } from '@/src/shared/theme/colors'

export default function ShiftDetails() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Shift Details</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.card,
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
    },
})
