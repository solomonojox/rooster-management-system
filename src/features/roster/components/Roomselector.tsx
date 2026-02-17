import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList } from 'react-native'
import { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'

interface Props {
    rooms: string[]
    selectedRoom: string
    onSelectRoom: (room: string) => void
}

export default function RoomSelector({ rooms, selectedRoom, onSelectRoom }: Props) {
    const [open, setOpen] = useState(false)

    const handleSelect = (room: string) => {
        onSelectRoom(room)
        setOpen(false)
    }

    return (
        <View>
            {/* Selector Row */}
            <TouchableOpacity
                style={styles.selector}
                onPress={() => setOpen(true)}
                activeOpacity={0.7}
            >
                <Text style={styles.selectorText}>{selectedRoom}</Text>
                <View style={styles.chevronBox}>
                    <Ionicons
                        name={open ? 'chevron-up' : 'chevron-down'}
                        size={18}
                        color="#1A1A2E"
                    />
                </View>
            </TouchableOpacity>

            {/* Dropdown Modal */}
            <Modal
                visible={open}
                transparent
                animationType="fade"
                onRequestClose={() => setOpen(false)}
            >
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={() => setOpen(false)}
                >
                    <View style={styles.dropdown}>
                        <FlatList
                            data={rooms}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        styles.option,
                                        item === selectedRoom && styles.optionSelected,
                                    ]}
                                    onPress={() => handleSelect(item)}
                                    activeOpacity={0.7}
                                >
                                    <Text
                                        style={[
                                            styles.optionText,
                                            item === selectedRoom && styles.optionTextSelected,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                    {item === selectedRoom && (
                                        <Ionicons name="checkmark" size={16} color="#4F46E5" />
                                    )}
                                </TouchableOpacity>
                            )}
                            ItemSeparatorComponent={() => <View style={styles.separator} />}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    selector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
        paddingVertical: 10,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#EFEFEF',
        marginBottom: 8
    },
    selectorText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    chevronBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E5E5EF',
        backgroundColor: '#FAFAFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.15)',
        justifyContent: 'flex-start',
    },
    dropdown: {
        marginTop: 120, // position below the selector
        marginHorizontal: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
        overflow: 'hidden',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    optionSelected: {
        backgroundColor: '#F5F4FF',
    },
    optionText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#3D3D5C',
    },
    optionTextSelected: {
        color: '#4F46E5',
        fontWeight: '700',
    },
    separator: {
        height: 1,
        backgroundColor: '#F0F0F5',
    },
})