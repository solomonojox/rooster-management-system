import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle, ImageStyle } from 'react-native';
import { colors, typography } from '@/theme';

interface AvatarProps {
    user: {
        firstName: string;
        lastName: string;
        avatar?: string;
    };
    size?: number;
    style?: ViewStyle & ImageStyle;
}

export const Avatar = ({ user, size = 32, style }: AvatarProps) => {
    const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

    if (user.avatar) {
        return (
            <Image
                source={{ uri: user.avatar }}
                style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }, style]}
            />
        );
    }

    return (
        <View
            style={[
                styles.avatarPlaceholder,
                {
                    width: size,
                    height: size,
                    borderRadius: size / 2,
                },
                style,
            ]}
        >
            <Text style={[styles.initialsText, { fontSize: size * 0.4 }]}>{initials}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    avatar: {
        backgroundColor: colors.gray200,
    },
    avatarPlaceholder: {
        backgroundColor: colors.gray300,
        justifyContent: 'center',
        alignItems: 'center',
    },
    initialsText: {
        color: colors.gray700,
        fontWeight: typography.fontWeight.semibold,
    },
});
