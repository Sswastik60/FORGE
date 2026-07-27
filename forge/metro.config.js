const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Support for .cjs files
config.resolver.sourceExts.push('cjs');

// Path aliases - critical for @/ imports
config.resolver.alias = {
  ...config.resolver.alias,
  '@': path.resolve(__dirname, 'src'),
};

module.exports = config;
