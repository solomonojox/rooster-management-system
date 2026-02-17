import { Shift } from '../types'

const OMAR_AVATAR =
    'https://res.cloudinary.com/dnkz7r4xi/image/upload/v1771247676/seman/Screenshot%202026-02-16%20141349.png'

const omar = { id: 'u1', name: 'Omar r.', avatarUrl: OMAR_AVATAR }
const elijah = { id: 'u2', name: 'Elijah a.', avatarUrl: '' }
const sara = { id: 'u3', name: 'Sara m.', avatarUrl: '' }
const james = { id: 'u4', name: 'James k.', avatarUrl: '' }

export const mockShifts: Shift[] = [
    {
        _id: '1',
        title: 'OchtenddienstShift',
        start: '08:00',
        end: '12:00',
        color: '#6C63FF',
        room: 'Room1',
        avatarUrl: OMAR_AVATAR,
        staffName: 'Omar r.',
        availability: false,
        date: '2026-02-16', // Feb 16
        description:
            'Dit is een kamer voor gesprekken tussen chirurgische artsen en patiënten over behandelingsopties.',
        dienst: 'Ochtend 8:00-12:00',
        dienstColor: '#FF7A00',
        kamer: 'Verkoeverruimte',
        team: [
            { id: 't1', members: [omar, elijah], timeStart: '4:00', timeEnd: '8:00', color: '#FF7A00', backgroundColor: '#FFF5EC' },
            { id: 't2', members: [omar, elijah], timeStart: '8:00', timeEnd: '12:00', color: '#6C63FF', backgroundColor: '#F0EFFF' },
        ],
        notesCount: 3,
        notes: [
            { id: 'n1', author: omar, timestamp: '2 min geleden', preview: 'Medewerker is medisch toegewezen a...' },
            { id: 'n2', author: omar, timestamp: '2 min geleden', preview: 'Medewerker is medisch toegewezen a...' },
        ],
    },
    {
        _id: '2',
        title: 'OchtenddienstShift',
        start: '08:00',
        end: '09:00',
        color: '#4DABF7',
        room: 'Room1',
        avatarUrl: OMAR_AVATAR,
        staffName: 'Omar r.',
        availability: true,
        date: '2026-02-17', // Feb 17
        description: 'Ochtendcontrole voor patiënten na operatie in de herstelkamer.',
        dienst: 'Ochtend 08:00-09:00',
        dienstColor: '#4DABF7',
        kamer: 'Herstelkamer',
        team: [
            { id: 't1', members: [omar, sara], timeStart: '8:00', timeEnd: '9:00', color: '#4DABF7', backgroundColor: '#EDF8FF' },
        ],
        notesCount: 1,
        notes: [
            { id: 'n1', author: sara, timestamp: '10 min geleden', preview: 'Patiënt vraagt om extra medicatie na...' },
        ],
    },
    {
        _id: '3',
        title: 'OchtenddienstShift',
        start: '9:30',
        end: '10:30',
        color: '#FF7A00',
        room: 'Room1',
        avatarUrl: OMAR_AVATAR,
        staffName: 'Omar r.',
        availability: true,
        date: '2026-02-17', // Feb 17
        description: 'Begeleiding van patiënten bij dagelijkse activiteiten en medicatiebeheer.',
        dienst: 'Ochtend 09:30-10:30',
        dienstColor: '#FF7A00',
        kamer: 'Activiteitenruimte',
        team: [
            { id: 't1', members: [omar, james], timeStart: '9:30', timeEnd: '10:30', color: '#FF7A00', backgroundColor: '#FFF5EC' },
        ],
        notesCount: 2,
        notes: [
            { id: 'n1', author: james, timestamp: '1 uur geleden', preview: 'Nieuwe patiënt opgenomen op kamer 3...' },
            { id: 'n2', author: omar, timestamp: '30 min geleden', preview: 'Medicatie tijdig toegediend aan alle...' },
        ],
    },
    {
        _id: '4',
        title: 'AvonddienstShift',
        start: '14:00',
        end: '22:00',
        color: '#FF7A00',
        room: 'Room1',
        avatarUrl: OMAR_AVATAR,
        staffName: 'Omar r.',
        availability: false,
        date: '2026-02-18', // Feb 18
        description: 'Avondronde met controle van vitale functies en patiëntrapportage.',
        dienst: 'Avond 14:00-22:00',
        dienstColor: '#FF7A00',
        kamer: 'Verpleegafdeling B',
        team: [
            { id: 't1', members: [omar, sara], timeStart: '14:00', timeEnd: '18:00', color: '#FF7A00', backgroundColor: '#FFF5EC' },
            { id: 't2', members: [elijah, james], timeStart: '18:00', timeEnd: '22:00', color: '#F06595', backgroundColor: '#FFF0F6' },
        ],
        notesCount: 4,
        notes: [
            { id: 'n1', author: sara, timestamp: '5 min geleden', preview: 'Patiënt op kamer 7 heeft koorts gemel...' },
            { id: 'n2', author: omar, timestamp: '20 min geleden', preview: 'Avondmedicatie volledig afgerond voor...' },
        ],
    },
    {
        _id: '5',
        title: 'NachtdienstShift',
        start: '22:00',
        end: '06:00',
        color: '#20C997',
        room: 'Room1',
        avatarUrl: OMAR_AVATAR,
        staffName: 'Omar r.',
        availability: true,
        date: '2026-02-18', // Feb 18
        description: 'Nachtdienst met continue monitoring van intensive care patiënten.',
        dienst: 'Nacht 22:00-06:00',
        dienstColor: '#20C997',
        kamer: 'Intensive Care',
        team: [
            { id: 't1', members: [omar, james], timeStart: '22:00', timeEnd: '02:00', color: '#20C997', backgroundColor: '#EDFAF5' },
            { id: 't2', members: [sara, elijah], timeStart: '02:00', timeEnd: '06:00', color: '#4DABF7', backgroundColor: '#EDF8FF' },
        ],
        notesCount: 2,
        notes: [
            { id: 'n1', author: james, timestamp: '1 uur geleden', preview: 'Rustige nacht, alle patiënten stabiel...' },
            { id: 'n2', author: omar, timestamp: '3 uur geleden', preview: 'Nieuwe opname verwacht rond 03:00...' },
        ],
    },
]