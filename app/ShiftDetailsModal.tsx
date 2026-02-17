import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    ScrollView,
    Image,
    Pressable,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Shift } from '@/src/features/roster/types'
import { icons } from '@/src/shared/icons/icons'
// import { colors } from '@/src/shared/theme/colors'

interface TeamMember {
    id: string
    name: string
    avatarUrl?: string
}

interface Props {
    visible: boolean
    shift: Shift | null
    onClose: () => void
    onNotesPress?: () => void
}

function OverlappingAvatars({ members }: { members: TeamMember[] }) {
    return (
        <View style={avatarStyles.row}>
            {members.slice(0, 3).map((m, i) => (
                <View
                    key={m.id}
                    style={[avatarStyles.wrapper, { marginLeft: i === 0 ? 0 : -10, zIndex: i }]}
                >
                    {m.avatarUrl ? (
                        <Image source={{ uri: m.avatarUrl }} style={avatarStyles.img} />
                    ) : (
                        <View style={[avatarStyles.img, avatarStyles.fallback]}>
                            <Text style={avatarStyles.initial}>
                                {m.name.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                    )}
                </View>
            ))}
        </View>
    )
}

const avatarStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    wrapper: {
        borderWidth: 2,
        borderColor: '#fff',
        borderRadius: 14,
    },
    img: {
        width: 26,
        height: 26,
        borderRadius: 13,
    },
    fallback: {
        backgroundColor: '#C4C4D4',
        alignItems: 'center',
        justifyContent: 'center',
    },
    initial: {
        fontSize: 10,
        fontWeight: '700',
        color: '#fff',
    },
})

export default function ShiftDetailsModal({ visible, shift, onClose, onNotesPress }: Props) {
    if (!shift) return null

    const memberNames = (members: TeamMember[]) =>
        members.map((m) => m.name).join(' , ')

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable style={styles.backdrop} onPress={onClose} />

            <View style={styles.sheet}>
                <View style={styles.handle} />

                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} hitSlop={8}>
                        <Ionicons name="chevron-back" size={22} color="#1A1A2E" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Shift Details</Text>
                    <TouchableOpacity onPress={onClose} hitSlop={8}>
                        <Ionicons name="close" size={22} color="#1A1A2E" />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.body}
                >
                    <View style={styles.metaRow}>
                        <View style={styles.metaItem}>
                            <Image source={icons.time}/>
                            <Text style={styles.metaText}>
                                {shift.start} - {shift.end}
                            </Text>
                        </View>
                        <View style={styles.metaDivider} />
                        <View style={styles.metaItem}>
                            <Image source={icons.calendar1}/>
                            <Text style={styles.metaText}>{shift.date}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />
                    <Text style={styles.sectionLabel}>Beschrijving</Text>
                    <Text style={styles.description}>{shift.description}</Text>

                    <View style={styles.divider} />

                    <View style={styles.twoCol}>
                        <View style={styles.col}>
                            <View style={styles.colHeader}>
                                <Text style={styles.sectionLabel}>Dienst</Text>
                            </View>
                            <View style={styles.dienstBg}>
                                <Text style={[styles.dienstText]}>
                                    {shift.dienst}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.colDivider} />

                        <View style={styles.col}>
                            <View style={styles.colHeader}>
                                <Ionicons name="business-outline" size={13} color="#AAAABC" />
                                <Text style={styles.sectionLabel}>  Kamers</Text>
                            </View>
                            <Text style={styles.kamerText}>{shift.kamer}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionLabel}>Team</Text>
                    <View style={styles.teamList}>
                        {shift.team?.map((slot) => (
                            <View
                                key={slot.id}
                                style={[styles.teamCard, { backgroundColor: slot.backgroundColor }]}
                            >
                                <View style={styles.teamCardLeft}>
                                    <OverlappingAvatars members={slot.members} />
                                    <Text style={styles.teamNames}>
                                        {memberNames(slot.members)}
                                    </Text>
                                </View>
                                <View style={[styles.timeBadge,]}>
                                    <Text style={[styles.timeBadgeText, { color: slot.color }]}>
                                        {slot.timeStart} - {slot.timeEnd}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.notitiesHeader}>
                        <Text style={styles.sectionLabel}>Notities</Text>
                        <TouchableOpacity
                            style={styles.notitiesLink}
                            onPress={onNotesPress}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.notitiesLinkText}>
                                {shift.notesCount} notities
                            </Text>
                            <Ionicons name="arrow-forward" size={14} color="#1A1A2E" />
                        </TouchableOpacity>
                    </View>

                    {shift.notes?.map((note) => (
                        <View key={note.id} style={styles.noteRow}>
                            <View style={styles.noteAvatar}>
                                {note.author.avatarUrl ? (
                                    <Image
                                        source={{ uri: note.author.avatarUrl }}
                                        style={styles.noteAvatarImg}
                                    />
                                ) : (
                                    <View style={[styles.noteAvatarImg, styles.noteAvatarFallback]}>
                                        <Text style={styles.noteAvatarInitial}>
                                            {note.author.name.charAt(0).toUpperCase()}
                                        </Text>
                                    </View>
                                )}
                            </View>
                            <View style={styles.noteContent}>
                                <View style={styles.noteTopRow}>
                                    <Text style={styles.noteAuthor}>{note.author.name}</Text>
                                    <Text style={styles.noteTimestamp}>{note.timestamp}</Text>
                                </View>
                                <Text style={styles.notePreview} numberOfLines={1}>
                                    {note.preview}
                                </Text>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    sheet: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingBottom: 32,
        maxHeight: '88%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
        elevation: 16,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#E0E0EC',
        alignSelf: 'center',
        marginTop: 10,
        marginBottom: 4,
    },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 14,
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1A1A2E',
    },

    // Body
    body: {
        paddingHorizontal: 20,
        paddingBottom: 16,
    },

    // Meta row (time + date)
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        // justifyContent: 'center',
        paddingVertical: 4,
        gap: 12,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    metaText: {
        fontSize: 13,
        color: '#3D3D5C',
        fontWeight: '500',
    },
    metaDivider: {
        width: 1,
        height: 14,
        backgroundColor: '#E0E0EC',
    },

    // Generic divider
    divider: {
        height: 1,
        backgroundColor: '#F0F0F8',
        marginVertical: 14,
    },

    // Section labels
    sectionLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 8,
    },

    // Description
    description: {
        fontSize: 13,
        color: '#6B6B8A',
        lineHeight: 20,
    },

    // Two column (Dienst + Kamers)
    twoCol: {
        flexDirection: 'row',
    },
    col: {
        flex: 1,
    },
    colHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    colDivider: {
        width: 1,
        backgroundColor: '#F0F0F8',
        marginHorizontal: 16,
    },
    dienstBadge: {
        alignSelf: 'flex-start',
        borderWidth: 1.5,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    dienstText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#E35F00'
    },
    dienstBg: {
        backgroundColor: '#FFF8EB',
        padding: 4,
        display: 'flex',
        alignItems: 'center',
        borderRadius: 10
    },
    kamerText: {
        fontSize: 13,
        color: '#3D3D5C',
        fontWeight: '500',
        marginTop: 2,
    },

    // Team
    teamList: {
        gap: 8,
    },
    teamCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 50,
        paddingHorizontal: 14,
        paddingVertical: 12,
    },
    teamCardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        flex: 1,
    },
    teamNames: {
        fontSize: 13,
        fontWeight: '500',
        color: '#3D3D5C',
    },
    timeBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    timeBadgeText: {
        fontSize: 12,
        fontWeight: '600',
    },

    // Notities
    notitiesHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    notitiesLink: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    notitiesLinkText: {
        fontSize: 13,
        fontWeight: '500',
        color: '#1A1A2E',
    },

    // Note rows
    noteRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        marginBottom: 6,
        backgroundColor: '#f8f8f8',
        padding: 10,
        borderRadius: 14
    },
    noteAvatar: {
        marginTop: 1,
    },
    noteAvatarImg: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    noteAvatarFallback: {
        backgroundColor: '#C4C4D4',
        alignItems: 'center',
        justifyContent: 'center',
    },
    noteAvatarInitial: {
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    noteContent: {
        flex: 1,
    },
    noteTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    noteAuthor: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A1A2E',
    },
    noteTimestamp: {
        fontSize: 11,
        color: '#AAAABC',
    },
    notePreview: {
        fontSize: 12,
        color: '#6B6B8A',
        lineHeight: 18,
    },
})