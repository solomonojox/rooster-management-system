const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

// Get the default config
const config = getDefaultConfig(__dirname, {
    // Enable CSS support
    isCSSEnabled: true,
});

// Add resolver options
config.resolver.sourceExts = [...config.resolver.sourceExts, 'css'];

// Apply NativeWind with proper options
module.exports = withNativeWind(config, {
    input: './app/global.css',
    // Add this if using Expo Router
    projectRoot: __dirname,
});