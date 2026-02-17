import { useShiftStore } from '@/store/useShiftStore'
import React, { useState } from 'react'
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Switch,
    Alert,
    Platform,
    FlatList,
    Image,
    ActivityIndicator,
} from 'react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import * as ImagePicker from 'expo-image-picker'
import { Shift } from '../types'
import { fileUpload } from '@/src/services/fileUpload'

const SAMPLE_MEMBERS = [
    { id: 'u1', name: 'Omar r.', avatarUrl: 'https://res.cloudinary.com/dnkz7r4xi/image/upload/v1771247676/seman/Screenshot%202026-02-16%20141349.png' },
    { id: 'u2', name: 'Elijah a.', avatarUrl: '' },
    { id: 'u3', name: 'Sara m.', avatarUrl: '' },
    { id: 'u4', name: 'James k.', avatarUrl: '' },
]

const SAMPLE_TEAMS = [
    {
        id: 't1',
        label: 'Night Team A  (22:00 – 02:00)',
        members: [SAMPLE_MEMBERS[0], SAMPLE_MEMBERS[3]],
        timeStart: '22:00',
        timeEnd: '02:00',
        color: '#20C997',
        backgroundColor: '#EDFAF5',
    },
    {
        id: 't2',
        label: 'Night Team B  (02:00 – 06:00)',
        members: [SAMPLE_MEMBERS[2], SAMPLE_MEMBERS[1]],
        timeStart: '02:00',
        timeEnd: '06:00',
        color: '#4DABF7',
        backgroundColor: '#EDF8FF',
    },
    {
        id: 't3',
        label: 'Morning Team  (08:00 – 12:00)',
        members: [SAMPLE_MEMBERS[0], SAMPLE_MEMBERS[1]],
        timeStart: '08:00',
        timeEnd: '12:00',
        color: '#6C63FF',
        backgroundColor: '#F0EFFF',
    },
    {
        id: 't4',
        label: 'Evening Team  (14:00 – 22:00)',
        members: [SAMPLE_MEMBERS[2], SAMPLE_MEMBERS[3]],
        timeStart: '14:00',
        timeEnd: '22:00',
        color: '#FF7A00',
        backgroundColor: '#FFF5EC',
    },
]

const ROOMS = ['Room1', 'Room2', 'Room3', 'Intensive Care', 'Herstelkamer', 'Verpleegafdeling B', 'Activiteitenruimte']
const AVAILABLE_COLORS = ['#20C997', '#4DABF7', '#FF7A00', '#C752E8', '#FF6B6B', '#6C63FF']
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + ':00')

const toISO = (d: Date) => {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
}

const formatDisplayDate = (d: Date) =>
    d.toLocaleDateString('nl-NL', { day: '2-digit', month: 'short', year: 'numeric' })

interface DropdownProps {
    label: string
    value: string
    options: string[]
    onSelect: (v: string) => void
    placeholder?: string
}

function Dropdown({ label, value, options, onSelect, placeholder }: DropdownProps) {
    const [open, setOpen] = useState(false)
    return (
        <View style={dd.wrapper}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <TouchableOpacity style={dd.trigger} onPress={() => setOpen(true)} activeOpacity={0.8}>
                <Text style={[dd.triggerText, !value && dd.placeholder]}>
                    {value || placeholder || 'Select…'}
                </Text>
                <Text style={dd.chevron}>▾</Text>
            </TouchableOpacity>

            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <TouchableOpacity style={dd.backdrop} activeOpacity={1} onPress={() => setOpen(false)}>
                    <View style={dd.sheet}>
                        <Text style={dd.sheetTitle}>{label}</Text>
                        <FlatList
                            data={options}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[dd.option, item === value && dd.optionActive]}
                                    onPress={() => { onSelect(item); setOpen(false) }}
                                >
                                    <Text style={[dd.optionText, item === value && dd.optionTextActive]}>{item}</Text>
                                    {item === value && <Text style={dd.checkmark}>✓</Text>}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    )
}

interface TeamDropdownProps {
    selectedIds: string[]
    onToggle: (id: string) => void
}

function TeamDropdown({ selectedIds, onToggle }: TeamDropdownProps) {
    const [open, setOpen] = useState(false)
    const selectedLabels = SAMPLE_TEAMS
        .filter(t => selectedIds.includes(t.id))
        .map(t => t.label.split('(')[0].trim())

    return (
        <View style={dd.wrapper}>
            <Text style={styles.label}>Team</Text>
            <TouchableOpacity style={dd.trigger} onPress={() => setOpen(true)} activeOpacity={0.8}>
                <Text style={[dd.triggerText, selectedLabels.length === 0 && dd.placeholder]} numberOfLines={1}>
                    {selectedLabels.length > 0 ? selectedLabels.join(', ') : 'Select teams…'}
                </Text>
                <Text style={dd.chevron}>▾</Text>
            </TouchableOpacity>

            <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
                <TouchableOpacity style={dd.backdrop} activeOpacity={1} onPress={() => setOpen(false)}>
                    <View style={dd.sheet}>
                        <Text style={dd.sheetTitle}>Select Teams</Text>
                        {SAMPLE_TEAMS.map((team) => {
                            const active = selectedIds.includes(team.id)
                            return (
                                <TouchableOpacity
                                    key={team.id}
                                    style={[dd.option, active && dd.optionActive]}
                                    onPress={() => onToggle(team.id)}
                                >
                                    <View style={{ flex: 1 }}>
                                        <Text style={[dd.optionText, active && dd.optionTextActive]}>{team.label}</Text>
                                        <Text style={dd.optionSub}>{team.members.map(m => m.name).join(' · ')}</Text>
                                    </View>
                                    <View style={[dd.checkbox, active && { backgroundColor: team.color, borderColor: team.color }]}>
                                        {active && <Text style={dd.checkboxTick}>✓</Text>}
                                    </View>
                                </TouchableOpacity>
                            )
                        })}
                        <TouchableOpacity style={dd.doneBtn} onPress={() => setOpen(false)}>
                            <Text style={dd.doneBtnText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    )
}

interface AvatarUploadProps {
    avatarUrl: string
    uploading: boolean
    onPress: () => void
}

function AvatarUpload({ avatarUrl, uploading, onPress }: AvatarUploadProps) {
    return (
        <View style={styles.avatarSection}>
            <TouchableOpacity style={styles.avatarWrapper} onPress={onPress} activeOpacity={0.8} disabled={uploading}>
                {avatarUrl ? (
                    <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarPlaceholderIcon}>👤</Text>
                    </View>
                )}

                <View style={styles.avatarBadge}>
                    {uploading
                        ? <ActivityIndicator size="small" color="#fff" />
                        : <Text style={styles.avatarBadgeIcon}>📷</Text>
                    }
                </View>
            </TouchableOpacity>

            <View style={styles.avatarInfo}>
                <Text style={styles.avatarLabel}>Profile Photo</Text>
                <Text style={styles.avatarSubLabel}>
                    {uploading ? 'Uploading…' : avatarUrl ? 'Tap to change' : 'Tap to upload'}
                </Text>
            </View>
        </View>
    )
}

interface ShiftModalProps {
    visible: boolean
    onClose: () => void
    initialDate?: string
    initialRoom?: string
}

export default function CreateShiftModal({ visible, onClose, initialDate, initialRoom }: ShiftModalProps) {
    const { fetchShifts, createShift, loading } = useShiftStore()

    const [avatarUrl, setAvatarUrl] = useState('')
    const [avatarUploading, setAvatarUploading] = useState(false)

    const [selectedDate, setSelectedDate] = useState<Date>(
        initialDate ? new Date(initialDate) : new Date()
    )
    const [showDatePicker, setShowDatePicker] = useState(false)

    const [startTime, setStartTime] = useState('22:00')
    const [endTime, setEndTime] = useState('06:00')

    const [title, setTitle] = useState('')
    const [staffName, setStaffName] = useState('')
    const [room, setRoom] = useState(initialRoom || 'Room1')
    const [kamer, setKamer] = useState(initialRoom || 'Room1')
    const [description, setDescription] = useState('')
    const [color, setColor] = useState('#20C997')
    const [availability, setAvailability] = useState(true)
    const [selectedTeamIds, setSelectedTeamIds] = useState<string[]>([])

    const toggleTeam = (id: string) =>
        setSelectedTeamIds(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])

    const handlePickAvatar = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

        if (status !== 'granted') {
            Alert.alert(
                'Permission required',
                'Please allow access to your photo library to upload an avatar.'
            )
            return
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.85,
        })

        if (result.canceled || !result.assets?.[0]) return

        const asset = result.assets[0]

        try {
            setAvatarUploading(true)

            const formData = new FormData()

            formData.append('file', {
                uri: asset.uri,
                name: asset.fileName || `avatar-${Date.now()}.jpg`,
                type: asset.mimeType || 'image/jpeg',
            } as any)

            const uploadedUrl = await fileUpload(formData)

            setAvatarUrl(uploadedUrl)
        } catch (err: any) {
            Alert.alert(
                'Upload failed',
                err.message || 'Could not upload image. Please try again.'
            )
        } finally {
            setAvatarUploading(false)
        }
    }

    const validate = (): boolean => {
        if (!title.trim()) { Alert.alert('Error', 'Title is required'); return false }
        if (!staffName.trim()) { Alert.alert('Error', 'Staff name is required'); return false }
        return true
    }

    const handleSubmit = async () => {
        if (!validate()) return
        try {
            const teams = SAMPLE_TEAMS.filter(t => selectedTeamIds.includes(t.id))
            const shiftData: Partial<Shift> = {
                title,
                start: startTime,
                end: endTime,
                color,
                room,
                avatarUrl,
                staffName,
                availability,
                date: toISO(selectedDate),
                description,
                dienst: `${startTime}-${endTime}`,
                dienstColor: color,
                kamer,
                team: teams,
                notesCount: 0,
                notes: [],
            }
            await createShift(shiftData)
            Alert.alert('Success', 'Shift created successfully')
            onClose()
            fetchShifts()
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to create shift')
        }
    }

    return (
        <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.sheet}>

                    <View style={styles.header}>
                        <View style={styles.dragHandle} />
                        <Text style={styles.headerTitle}>Create New Shift</Text>
                        <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                            <Text style={styles.closeBtnText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.body} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

                        <Text style={styles.sectionTitle}>Avatar</Text>
                        <AvatarUpload
                            avatarUrl={avatarUrl}
                            uploading={avatarUploading}
                            onPress={handlePickAvatar}
                        />
                        
                        {avatarUrl ? (
                            <Text style={styles.avatarUrlPreview} numberOfLines={1}>{avatarUrl}</Text>
                        ) : null}

                        <Text style={styles.sectionTitle}>Basic Information</Text>

                        <Text style={styles.label}>Title *</Text>
                        <TextInput
                            style={styles.input}
                            value={title}
                            onChangeText={setTitle}
                            placeholder="e.g., NachtdienstShift"
                            placeholderTextColor="#B0B0C8"
                        />

                        <Dropdown
                            label="Staff Name *"
                            value={staffName}
                            options={SAMPLE_MEMBERS.map(m => m.name)}
                            onSelect={setStaffName}
                            placeholder="Select staff member…"
                        />

                        <Text style={styles.sectionTitle}>Date & Time</Text>

                        <Text style={styles.label}>Date</Text>
                        <TouchableOpacity style={styles.input} onPress={() => setShowDatePicker(true)} activeOpacity={0.8}>
                            <Text style={styles.inputText}>{formatDisplayDate(selectedDate)}</Text>
                        </TouchableOpacity>

                        {showDatePicker && (
                            <DateTimePicker
                                value={selectedDate}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
                                onChange={(_, date) => {
                                    setShowDatePicker(Platform.OS === 'ios')
                                    if (date) setSelectedDate(date)
                                }}
                                minimumDate={new Date()}
                            />
                        )}
                        {showDatePicker && Platform.OS === 'android' && (
                            <TouchableOpacity style={styles.doneRow} onPress={() => setShowDatePicker(false)}>
                                <Text style={styles.doneText}>Done</Text>
                            </TouchableOpacity>
                        )}

                        <View style={styles.row}>
                            <View style={styles.flex1}>
                                <Dropdown label="Start Time" value={startTime} options={HOURS} onSelect={setStartTime} />
                            </View>
                            <View style={styles.gap} />
                            <View style={styles.flex1}>
                                <Dropdown label="End Time" value={endTime} options={HOURS} onSelect={setEndTime} />
                            </View>
                        </View>

                        <Text style={styles.sectionTitle}>Location</Text>
                        <Dropdown
                            label="Room"
                            value={room}
                            options={ROOMS}
                            onSelect={(v) => { setRoom(v); setKamer(v) }}
                        />

                        <Text style={styles.sectionTitle}>Color</Text>
                        <View style={styles.colorRow}>
                            {AVAILABLE_COLORS.map(c => (
                                <TouchableOpacity
                                    key={c}
                                    style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotActive]}
                                    onPress={() => setColor(c)}
                                >
                                    {color === c && <Text style={styles.colorCheck}>✓</Text>}
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.sectionTitle}>Team</Text>
                        <TeamDropdown selectedIds={selectedTeamIds} onToggle={toggleTeam} />

                        {selectedTeamIds.length > 0 && (
                            <View style={styles.teamPreviews}>
                                {SAMPLE_TEAMS.filter(t => selectedTeamIds.includes(t.id)).map(team => (
                                    <View key={team.id} style={[styles.teamCard, { borderLeftColor: team.color }]}>
                                        <Text style={[styles.teamCardTitle, { color: team.color }]}>
                                            {team.timeStart} – {team.timeEnd}
                                        </Text>
                                        <Text style={styles.teamCardMembers}>
                                            {team.members.map(m => m.name).join(' · ')}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        <Text style={styles.sectionTitle}>Description</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            value={description}
                            onChangeText={setDescription}
                            placeholder="Add shift description…"
                            placeholderTextColor="#B0B0C8"
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />

                        <Text style={styles.sectionTitle}>Availability</Text>
                        <View style={styles.switchRow}>
                            <Text style={styles.switchLabel}>{availability ? 'Available' : 'Unavailable'}</Text>
                            <Switch
                                value={availability}
                                onValueChange={setAvailability}
                                trackColor={{ false: '#EDEDF5', true: '#20C997' }}
                                thumbColor="#FFFFFF"
                            />
                        </View>

                        <View style={{ height: 32 }} />
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={onClose}>
                            <Text style={styles.cancelBtnText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.btn, styles.submitBtn, (loading || avatarUploading) && styles.btnDisabled]}
                            onPress={handleSubmit}
                            disabled={loading || avatarUploading}
                        >
                            <Text style={styles.submitBtnText}>
                                {loading ? 'Creating…' : 'Create Shift'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        minHeight: '85%',
        maxHeight: '95%',
    },
    header: {
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#EDEDF5',
    },
    dragHandle: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#DDDDE8',
        marginBottom: 14,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    closeBtn: {
        position: 'absolute',
        right: 16,
        top: 22,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F7F7FC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeBtnText: {
        fontSize: 14,
        color: '#8A8A9E',
        fontWeight: '600',
    },
    body: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A2E',
        marginTop: 20,
        marginBottom: 12,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#444466',
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#F7F7FC',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 13,
        fontSize: 15,
        color: '#1A1A2E',
        borderWidth: 1,
        borderColor: '#EDEDF5',
        marginBottom: 14,
        justifyContent: 'center',
    },
    inputText: {
        fontSize: 15,
        color: '#1A1A2E',
    },
    textArea: {
        minHeight: 96,
        paddingTop: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    flex1: { flex: 1 },
    gap: { width: 12 },
    doneRow: {
        alignItems: 'flex-end',
        marginBottom: 8,
    },
    doneText: {
        color: '#6C63FF',
        fontWeight: '700',
        fontSize: 14,
    },
    colorRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 8,
    },
    colorDot: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    colorDotActive: {
        borderWidth: 3,
        borderColor: '#1A1A2E',
    },
    colorCheck: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    teamPreviews: {
        gap: 8,
        marginTop: 10,
        marginBottom: 4,
    },
    teamCard: {
        backgroundColor: '#F7F7FC',
        borderRadius: 10,
        padding: 12,
        borderLeftWidth: 4,
        borderWidth: 1,
        borderColor: '#EDEDF5',
    },
    teamCardTitle: {
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 2,
    },
    teamCardMembers: {
        fontSize: 12,
        color: '#8A8A9E',
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F7F7FC',
        paddingHorizontal: 14,
        paddingVertical: 13,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EDEDF5',
    },
    switchLabel: {
        fontSize: 15,
        color: '#1A1A2E',
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: '#EDEDF5',
        gap: 12,
    },
    btn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelBtn: {
        backgroundColor: '#F7F7FC',
        borderWidth: 1,
        borderColor: '#EDEDF5',
    },
    submitBtn: {
        backgroundColor: '#6C63FF',
    },
    btnDisabled: { opacity: 0.5 },
    cancelBtnText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#8A8A9E',
    },
    submitBtnText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFFFFF',
    },

    avatarSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 8,
    },
    avatarWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        position: 'relative',
    },
    avatarImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#EDEDF5',
    },
    avatarPlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F0F0F8',
        borderWidth: 2,
        borderColor: '#EDEDF5',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarPlaceholderIcon: {
        fontSize: 32,
    },
    avatarBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#6C63FF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    avatarBadgeIcon: {
        fontSize: 12,
    },
    avatarInfo: {
        flex: 1,
    },
    avatarLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 3,
    },
    avatarSubLabel: {
        fontSize: 12,
        color: '#8A8A9E',
    },
    avatarUrlPreview: {
        fontSize: 11,
        color: '#B0B0C8',
        marginBottom: 8,
        marginTop: -4,
    },
})

const dd = StyleSheet.create({
    wrapper: {
        marginBottom: 14,
    },
    trigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F7F7FC',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 13,
        borderWidth: 1,
        borderColor: '#EDEDF5',
    },
    triggerText: {
        fontSize: 15,
        color: '#1A1A2E',
        flex: 1,
    },
    placeholder: {
        color: '#B0B0C8',
    },
    chevron: {
        fontSize: 14,
        color: '#8A8A9E',
        marginLeft: 8,
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
        maxHeight: '60%',
    },
    sheetTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A2E',
        marginBottom: 12,
        textAlign: 'center',
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 13,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F8',
    },
    optionActive: {
        backgroundColor: '#F5F4FF',
    },
    optionText: {
        fontSize: 15,
        color: '#1A1A2E',
        fontWeight: '500',
    },
    optionTextActive: {
        color: '#6C63FF',
        fontWeight: '700',
    },
    optionSub: {
        fontSize: 12,
        color: '#8A8A9E',
        marginTop: 2,
    },
    checkmark: {
        fontSize: 16,
        color: '#6C63FF',
        fontWeight: '700',
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 6,
        borderWidth: 1.5,
        borderColor: '#DDDDE8',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
    },
    checkboxTick: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '700',
    },
    doneBtn: {
        marginTop: 16,
        backgroundColor: '#6C63FF',
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
    },
    doneBtnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },
})