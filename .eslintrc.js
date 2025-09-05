module.exports = {
  ignorePatterns: [
    'tmp.js',
    'node_modules/',
    'config/',
    'build/',
    'scripts/',
    'public/',
    'docs/',
  ],
  env: {
    node: true,
    es6: true,
  },
  extends: [
    'google',
  ],
  rules: {
    'operator-linebreak': ['error', 'before'],
    'require-jsdoc': ['error', {
      require: {
        FunctionDeclaration: false,
        MethodDefinition: false,
        ClassDeclaration: false,
        ArrowFunctionExpression: false,
        FunctionExpression: false,
      },
    }],
    'valid-jsdoc': ['error', {
      requireParamDescription: false,
      requireParamType: false,
      requireReturnDescription: false,
      requireReturnType: false,
      requireReturn: false,
    }],
    'max-len': ['error', {code: 120}],
    'camelcase': ['error', {properties: 'never'}],
  },
  globals: {
    Atomics: 'readonly',
    SharedArrayBuffer: 'readonly',
  },
};
