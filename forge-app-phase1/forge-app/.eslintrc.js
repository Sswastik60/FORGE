module.exports = {
  root: true,
  extends: ['expo', 'prettier'],
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // Class components are disallowed project-wide, with a single sanctioned
    // exception: React error boundaries, which have no hook-based equivalent.
    // See src/components/ErrorBoundary.js.
    'react/prefer-stateless-function': 'off',
  },
};
