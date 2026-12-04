import preset from 'eslint-config-htmlacademy/vanilla';

export default [
  ...preset,
  {
    rules: {
      'no-console': ['error', {allow: ['error']}],
    },
  },
];
