import { Tabs } from 'expo-router'
// import { Ionicons } from '@expo/vector-icons'
import { Image } from 'react-native'
import { icons } from '@/src/shared/icons/icons'

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#5B6CFF',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        // <Ionicons name="home-outline" size={size} color={color} />
                        <Image source={icons.home} tintColor={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="roster"
                options={{
                    title: 'Roster',
                    tabBarIcon: ({ color, size }) => (
                        <Image source={icons.calendar2} tintColor={color} />
                        // <Ionicons name="calendar-outline" size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name="publications"
                options={{
                    title: 'Publications',
                    tabBarIcon: ({ color, size }) => (
                        // <Ionicons name="document-text-outline" size={size} color={color} />
                        <Image source={icons.brochure} tintColor={color}/>
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        // <Ionicons name="person-outline" size={size} color={color} />
                        <Image source={icons.user} tintColor={color} />
                    ),
                }}
            />
        </Tabs>
    )
}
