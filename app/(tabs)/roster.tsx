import { Text, StyleSheet, View, TouchableOpacity, Modal, Pressable } from 'react-native'
import DateSelector from '@/src/features/roster/components/DateSelector'
import Timeline from '@/src/features/roster/components/Timeline'
import { colors } from '@/src/shared/theme/colors'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import CreateShiftModal from '@/src/features/roster/components/CreateShiftModal'

export default function RosterScreen() {
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [menuVisible, setMenuVisible] = useState(false)
    const [modalVisible, setModalVisible] = useState(false)

    const handleAddShift = () => {
        setModalVisible(true)
        // TODO: navigate to Add Shift screen or open Add Shift modal
    }

    return (
        <SafeAreaView style={styles.container}>
            {/* Header row */}
            <View style={styles.header}>
                <Text style={styles.title}>Mijn rooster</Text>

                {/* 3-dot button */}
                <TouchableOpacity
                    style={styles.dotsButton}
                    onPress={() => setMenuVisible(true)}
                    activeOpacity={0.7}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                    <View style={styles.dot} />
                </TouchableOpacity>
            </View>

            <DateSelector
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
            />

            <Timeline selectedDate={selectedDate} />

            {/* Dropdown menu */}
            <Modal
                visible={menuVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setMenuVisible(false)}
            >
                <Pressable
                    style={styles.backdrop}
                    onPress={() => setMenuVisible(false)}
                >
                    <Pressable style={styles.menu} onPress={() => { }}>

                        <TouchableOpacity
                            style={styles.menuItem}
                            activeOpacity={0.6}
                            onPress={() => {
                                setMenuVisible(false)
                                handleAddShift()
                            }}
                        >
                            <Text style={styles.menuItemText}>Add Shift</Text>
                        </TouchableOpacity>

                        <View style={styles.separator} />

                        <TouchableOpacity
                            style={styles.menuItem}
                            activeOpacity={0.6}
                            onPress={() => {
                                setMenuVisible(false)
                                console.log('Create Team')
                            }}
                        >
                            <Text style={styles.menuItemText}>Create Team</Text>
                        </TouchableOpacity>

                        <View style={styles.separator} />

                        <TouchableOpacity
                            style={styles.menuItem}
                            activeOpacity={0.6}
                            onPress={() => {
                                setMenuVisible(false)
                                console.log('Create Group')
                            }}
                        >
                            <Text style={styles.menuItemText}>Create Group</Text>
                        </TouchableOpacity>

                    </Pressable>
                </Pressable>
            </Modal>

            <CreateShiftModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                initialDate="2026-02-18"
                initialRoom="Room1"
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 1,
        position: 'relative',
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 14,
        marginBottom: 16,
        marginTop: 4
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
    },

    dotsButton: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        borderColor: '#E5E7EB',
        borderWidth: 1,
    },

    dot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#242424',
    },

    room: {
        fontSize: 16,
        fontWeight: '600',
        marginVertical: 12,
    },




    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },

    menu: {
        position: 'absolute',
        top: 88,
        right: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        minWidth: 190,
        paddingVertical: 6,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 10,

        borderWidth: 1,
        borderColor: '#F0F0F5',
    },

    menuItem: {
        paddingHorizontal: 18,
        paddingVertical: 14,
    },

    menuItemText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },

    separator: {
        height: 1,
        backgroundColor: '#F2F2F7',
        marginHorizontal: 12,
    },

})