import { Text, StyleSheet, Pressable } from 'react-native'
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from 'react-native-reanimated'
import { Shift } from '../types'
import { getTopOffset, getHeight } from '../utils/timeUtils'
import { router } from 'expo-router'

interface Props {
    shift: Shift
}

export default function ShiftBlock({ shift }: Props) {
    const scale = useSharedValue(1)

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }))

    return (
        <Pressable
            onPressIn={() => (scale.value = withSpring(0.97))}
            onPressOut={() => (scale.value = withSpring(1))}
            onPress={() => router.push('/shift-details')}
        >
            <Animated.View
                style={[
                    styles.block,
                    {
                        top: getTopOffset(shift.start),
                        height: getHeight(shift.start, shift.end),
                        borderLeftColor: shift.color,
                    },
                    animatedStyle,
                ]}
            >
                <Text style={styles.title}>{shift.title}</Text>
                <Text style={[styles.time, { color: shift.color }]}>
                    {shift.start} - {shift.end}
                </Text>
            </Animated.View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    block: {
        position: 'absolute',
        left: 0,
        right: 10,
        backgroundColor: '#EDEBFF',
        borderRadius: 12,
        padding: 10,
        borderLeftWidth: 4,
    },
    title: {
        fontWeight: '600',
        fontSize: 13,
    },
    time: {
        fontSize: 12,
        marginTop: 4,
    },
})
