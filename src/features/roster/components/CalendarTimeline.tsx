import { View, ScrollView, StyleSheet } from 'react-native'
import TimeGrid from './TimeGrid'
import ShiftBlock from './ShiftBlock'
import CurrentTimeIndicator from './CurrentTimeIndicator'
import { mockShifts } from './mockShifts'
import { HOUR_HEIGHT, START_HOUR, END_HOUR } from '../utils/timeUtils'

export default function CalendarTimeline() {
    const totalHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT

    return (
        <ScrollView>
            <View style={{ flexDirection: 'row' }}>
                <TimeGrid />

                <View style={[styles.timeline, { height: totalHeight }]}>
                    <CurrentTimeIndicator />

                    {mockShifts.map((shift) => (
                        <ShiftBlock key={shift.id} shift={shift} />
                    ))}
                </View>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    timeline: {
        flex: 1,
        position: 'relative',
    },
})