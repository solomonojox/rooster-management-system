export interface TeamMember {
    id: string
    name: string
    avatarUrl?: string
}

export interface TeamSlot {
    id: string
    members: TeamMember[]
    timeStart: string
    timeEnd: string
    color: string
    backgroundColor: string
}

export interface ShiftNote {
    id: string
    author: TeamMember
    timestamp: string
    preview: string
}

export interface Shift {
    _id: string
    title: string
    start: string
    end: string
    color: string
    room: string
    avatarUrl?: string
    staffName?: string
    availability?: boolean

    date?: string
    description?: string
    dienst?: string
    dienstColor?: string
    kamer?: string
    team?: TeamSlot[]
    notesCount?: number
    notes?: ShiftNote[]
}