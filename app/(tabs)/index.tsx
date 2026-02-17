import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const QUICK_ACTIONS = [
    { icon: '📅', label: 'My Roster',    bg: '#EEF0FF', color: '#6C63FF' },
    { icon: '📋', label: 'Publications', bg: '#E8FDF0', color: '#20C997' },
    { icon: '👥', label: 'Team',         bg: '#E8F4FD', color: '#4DABF7' },
]

const STATS = [
    { value: '12', label: 'Shifts\nthis month' },
    { value: '4',  label: 'Upcoming\nthis week' },
    { value: '98%', label: 'Attendance\nrate' },
]

export default function Index() {
    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.topBar}>
                    <View style={styles.logoMark}>
                        <Text style={styles.logoText}>S</Text>
                    </View>
                    <TouchableOpacity style={styles.avatarBtn}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/150?img=33' }}
                            style={styles.avatar}
                        />
                        <View style={styles.onlineDot} />
                    </TouchableOpacity>
                </View>

                <View style={styles.hero}>
                    <Text style={styles.greeting}>Good morning 👋</Text>
                    <Text style={styles.name}>Akpa Solomon</Text>
                    <Text style={styles.subtitle}>
                        {`Here's what's`} happening{'\n'}with your schedule today.
                    </Text>
                </View>

                <View style={styles.statsRow}>
                    {STATS.map((s) => (
                        <View key={s.label} style={styles.statCard}>
                            <Text style={styles.statValue}>{s.value}</Text>
                            <Text style={styles.statLabel}>{s.label}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.actionsGrid}>
                    {QUICK_ACTIONS.map((a) => (
                        <TouchableOpacity key={a.label} style={styles.actionCard} activeOpacity={0.8}>
                            <View style={[styles.actionIcon, { backgroundColor: a.bg }]}>
                                <Text style={styles.actionEmoji}>{a.icon}</Text>
                            </View>
                            <Text style={[styles.actionLabel, { color: a.color }]}>{a.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>{`Today's`} Shift</Text>
                <View style={styles.shiftCard}>
                    <View style={styles.shiftAccent} />
                    <View style={styles.shiftBody}>
                        <Text style={styles.shiftTitle}>OchtenddienstShift</Text>
                        <Text style={styles.shiftTime}>08:00 – 12:00</Text>
                        <View style={styles.shiftMeta}>
                            <View style={styles.shiftBadge}>
                                <Text style={styles.shiftBadgeText}>Room 1</Text>
                            </View>
                            <View style={[styles.shiftBadge, styles.shiftBadgeGreen]}>
                                <Text style={[styles.shiftBadgeText, { color: '#20C997' }]}>Available</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.shiftArrow}>
                        <Text style={styles.shiftArrowText}>›</Text>
                    </View>
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F7F7FC',
    },
    scroll: { flex: 1 },
    content: {
        paddingHorizontal: 20,
        paddingTop: 8,
    },

    // ── Top bar ──────────────────────────────────────
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 28,
    },
    logoMark: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#6C63FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#fff',
    },
    avatarBtn: {
        position: 'relative',
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        borderWidth: 2,
        borderColor: '#EDEDF5',
    },
    onlineDot: {
        position: 'absolute',
        bottom: 1,
        right: 1,
        width: 11,
        height: 11,
        borderRadius: 6,
        backgroundColor: '#20C997',
        borderWidth: 2,
        borderColor: '#F7F7FC',
    },

    // ── Hero ─────────────────────────────────────────
    hero: {
        marginBottom: 28,
    },
    greeting: {
        fontSize: 16,
        color: '#8A8A9E',
        fontWeight: '500',
        marginBottom: 2,
    },
    name: {
        fontSize: 34,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.8,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 15,
        color: '#8A8A9E',
        lineHeight: 22,
        fontWeight: '400',
    },

    // ── Stats ────────────────────────────────────────
    statsRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 28,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#6C63FF',
        letterSpacing: -0.5,
    },
    statLabel: {
        fontSize: 11,
        color: '#8A8A9E',
        textAlign: 'center',
        marginTop: 4,
        lineHeight: 15,
        fontWeight: '500',
    },

    // ── Section title ─────────────────────────────────
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 14,
        letterSpacing: -0.3,
    },

    // ── Quick actions ─────────────────────────────────
    actionsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 28,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        gap: 10,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    actionIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionEmoji: {
        fontSize: 22,
    },
    actionLabel: {
        fontSize: 12,
        fontWeight: '700',
        textAlign: 'center',
    },

    // ── Shift card ───────────────────────────────────
    shiftCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
        elevation: 3,
    },
    shiftAccent: {
        width: 5,
        alignSelf: 'stretch',
        backgroundColor: '#6C63FF',
    },
    shiftBody: {
        flex: 1,
        padding: 16,
        gap: 6,
    },
    shiftTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    shiftTime: {
        fontSize: 13,
        color: '#6C63FF',
        fontWeight: '600',
    },
    shiftMeta: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 2,
    },
    shiftBadge: {
        backgroundColor: '#F0F0F8',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    shiftBadgeGreen: {
        backgroundColor: '#E8FDF0',
    },
    shiftBadgeText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#6A6A8A',
    },
    shiftArrow: {
        paddingRight: 16,
    },
    shiftArrowText: {
        fontSize: 24,
        color: '#DDDDE8',
        fontWeight: '300',
    },
})