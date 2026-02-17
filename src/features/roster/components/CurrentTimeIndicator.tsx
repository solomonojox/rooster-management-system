import { View, StyleSheet } from 'react-native'

export default function CurrentTimeIndicator() {

    return (
        <View style={styles.currentTimeIndicator}>
            <View style={styles.currentTimeDot} />
            <View style={styles.currentTimeLine} />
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
        left: -38,
        right: 0,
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