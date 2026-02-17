import 'dotenv/config';

const baseConfig = {
    name: "Roster Manager",
    slug: "rooster-manager",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/adaptive-icon.png",
    scheme: "mobile",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
        supportsTablet: true,
    },

    android: {
        adaptiveIcon: {
            backgroundColor: "#E6F4FE",
            foregroundImage: "./assets/images/adaptive-icon.png",
        },
        edgeToEdgeEnabled: true,
        predictiveBackGestureEnabled: false,
    },

    web: {
        output: "server",
        favicon: "./assets/images/favicon.png",
        bundler: "metro",
    },

    plugins: [
        "expo-router",
        "expo-secure-store",
        [
            "expo-splash-screen",
            {
                image: "./assets/images/favicon.png",
                imageWidth: 100,
                resizeMode: "contain",
                backgroundColor: "#ffffff",
                dark: {
                    backgroundColor: "#000000",
                },
            },
        ],
    ],

    experiments: {
        typedRoutes: true,
        reactCompiler: true,
    },
};

export default {
    expo: {
        ...baseConfig,

        extra: {
            apiBaseUrl: process.env.API_BASE_URL,
            apiKey: process.env.API_KEY,
        },
    },
};