import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Switch } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

const MENU_SECTIONS = [
    {
        title: 'Account',
        items: [
            { icon: '👤', label: 'Personal Information' },
            { icon: '🔒', label: 'Privacy & Security' },
            { icon: '🔔', label: 'Notifications' },
        ],
    },
    {
        title: 'Preferences',
        items: [
            { icon: '🌐', label: 'Language' },
            { icon: '🎨', label: 'Appearance' },
        ],
    },
    {
        title: 'Support',
        items: [
            { icon: '❓', label: 'Help Center' },
            { icon: '📨', label: 'Contact Us' },
        ],
    },
]

export default function Profile() {
    const [notificationsOn, setNotificationsOn] = useState(true)

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                    <TouchableOpacity style={styles.editBtn}>
                        <Text style={styles.editBtnText}>Edit</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.profileCard}>
                    <View style={styles.avatarWrapper}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/150?img=33' }}
                            style={styles.avatar}
                        />
                        <View style={styles.onlineDot} />
                    </View>
                    <Text style={styles.profileName}>Omar Rashid</Text>
                    <Text style={styles.profileRole}>Senior Nurse · Room 1</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>128</Text>
                            <Text style={styles.statLabel}>Shifts</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>98%</Text>
                            <Text style={styles.statLabel}>Attendance</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>4.9</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.toggleCard}>
                    <View style={styles.toggleLeft}>
                        <View style={styles.toggleIconWrap}>
                            <Text style={styles.toggleIcon}>🔔</Text>
                        </View>
                        <View>
                            <Text style={styles.toggleLabel}>Push Notifications</Text>
                            <Text style={styles.toggleSub}>Shift reminders & updates</Text>
                        </View>
                    </View>
                    <Switch
                        value={notificationsOn}
                        onValueChange={setNotificationsOn}
                        trackColor={{ false: '#EDEDF5', true: '#6C63FF' }}
                        thumbColor="#FFFFFF"
                    />
                </View>

                {MENU_SECTIONS.map((section) => (
                    <View key={section.title} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <View style={styles.menuCard}>
                            {section.items.map((item, idx) => (
                                <TouchableOpacity
                                    key={item.label}
                                    style={[
                                        styles.menuItem,
                                        idx < section.items.length - 1 && styles.menuItemBorder,
                                    ]}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.menuItemLeft}>
                                        <View style={styles.menuIconWrap}>
                                            <Text style={styles.menuIcon}>{item.icon}</Text>
                                        </View>
                                        <Text style={styles.menuLabel}>{item.label}</Text>
                                    </View>
                                    <Text style={styles.menuChevron}>›</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}

                <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.8}>
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Version 1.0.0</Text>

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

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.5,
    },
    editBtn: {
        backgroundColor: '#EEF0FF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    editBtnText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#6C63FF',
    },

    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 14,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        borderWidth: 3,
        borderColor: '#EEF0FF',
    },
    onlineDot: {
        position: 'absolute',
        bottom: 3,
        right: 3,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#20C997',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    profileName: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.4,
        marginBottom: 4,
    },
    profileRole: {
        fontSize: 14,
        color: '#8A8A9E',
        fontWeight: '500',
        marginBottom: 20,
    },

    statsRow: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-around',
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F8',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#6C63FF',
        letterSpacing: -0.4,
    },
    statLabel: {
        fontSize: 12,
        color: '#8A8A9E',
        marginTop: 3,
        fontWeight: '500',
    },
    statDivider: {
        width: 1,
        height: 32,
        backgroundColor: '#EDEDF5',
        alignSelf: 'center',
    },

    toggleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 14,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 2,
    },
    toggleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    toggleIconWrap: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#EEF0FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    toggleIcon: {
        fontSize: 18,
    },
    toggleLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 2,
    },
    toggleSub: {
        fontSize: 12,
        color: '#8A8A9E',
        fontWeight: '400',
    },

    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#8A8A9E',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
        marginBottom: 10,
        marginLeft: 4,
    },
    menuCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 2,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    menuItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F8',
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    menuIconWrap: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: '#F7F7FC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuIcon: {
        fontSize: 17,
    },
    menuLabel: {
        fontSize: 15,
        fontWeight: '500',
        color: '#1A1A2E',
    },
    menuChevron: {
        fontSize: 22,
        color: '#DDDDE8',
        fontWeight: '300',
    },

    signOutBtn: {
        backgroundColor: '#FFF0F0',
        borderRadius: 16,
        paddingVertical: 15,
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#FFD9D9',
    },
    signOutText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FF6B6B',
    },

    version: {
        textAlign: 'center',
        fontSize: 12,
        color: '#C0C0D0',
        fontWeight: '400',
    },
})