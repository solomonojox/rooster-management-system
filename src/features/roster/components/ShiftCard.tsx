import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import { Shift } from '../types'
import { getShiftColors } from '../utils/shiftColors'
import ShiftDetailsModal from '@/app/ShiftDetailsModal'
import { useState } from 'react'

interface Props {
    shift: Shift
    // isCurrentSlot: boolean
}

export default function ShiftCard({ shift }: Props) {
    const { borderColor, backgroundColor } = getShiftColors(shift._id)
    const [modalShift, setModalShift] = useState<Shift | null>(null)

    return (
        <>
            <TouchableOpacity
                style={[
                    styles.card,
                    { borderLeftColor: borderColor, backgroundColor },
                    // isCurrentSlot && styles.currentSlotCard,
                ]}
                onPress={() => setModalShift(shift)}
                // onPress={() => router.push('/shift-details')}
                activeOpacity={0.8}
            >
                {/* Top row: title + time */}
                <View style={styles.row}>
                    <Text style={styles.title}>{shift.title}</Text>
                    <Text style={[styles.time, { color: borderColor }]}>
                        {shift.start} - {shift.end}
                    </Text>
                </View>

                {/* Bottom row: avatar + staff name + availability */}
                <View style={styles.staffRow}>
                    <View style={styles.avatarWrapper}>
                        {shift.avatarUrl ? (
                            <Image
                                source={{ uri: shift.avatarUrl }}
                                style={styles.avatar}
                            />
                        ) : (
                            <View style={[styles.avatar, styles.avatarFallback]}>
                                <Text style={styles.avatarInitial}>
                                    {shift.staffName ? shift.staffName.charAt(0).toUpperCase() : '?'}
                                </Text>
                            </View>
                        )}
                    </View>

                    <Text style={styles.staffName}>
                        {shift.staffName}
                        <Text style={styles.dot}> · </Text>
                        <Text style={styles.availability}>
                            {shift.availability ? 'Beschikbaar' : 'Niet beschikbaar.'}
                        </Text>
                    </Text>
                </View>
            </TouchableOpacity>

            <ShiftDetailsModal
                visible={!!modalShift}
                shift={modalShift}
                onClose={() => setModalShift(null)}
            />
        </>
    )
}

const styles = StyleSheet.create({
    card: {
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        marginBottom: 10,
        borderLeftWidth: 2.5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 0.5 },
        shadowOpacity: 0.04,
        shadowRadius: 1,
        elevation: 1,
    },
    currentSlotCard: {
        shadowOpacity: 0.08,
        shadowRadius: 6,
        // elevation: 3,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    title: {
        fontWeight: '600',
        fontSize: 14,
        color: '#1A1A2E',
        flexShrink: 1,
        marginRight: 8,
    },
    time: {
        fontSize: 13,
        fontWeight: '600',
        flexShrink: 0,
    },
    staffRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    avatarWrapper: {
        width: 24,
        height: 24,
        borderRadius: 12,
        overflow: 'hidden',
    },
    avatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    avatarFallback: {
        backgroundColor: '#C4C4D4',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarInitial: {
        fontSize: 11,
        fontWeight: '700',
        color: '#fff',
    },
    staffName: {
        fontSize: 12,
        color: '#3D3D5C',
        fontWeight: '500',
    },
    dot: {
        color: '#9999BB',
    },
    availability: {
        color: '#9999BB',
        fontWeight: '400',
    },
})