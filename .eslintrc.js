module.exports = {
  root: true,
  env: {
    es2021: true,
    node: true,
  },
  ignorePatterns: [
    '**/__tests__/**', 
    '**/node_modules/**',
    '.eslintrc.js'
  ],
  extends: [
    '@react-native',
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime', // React 17 이상에서 JSX 변환을 위한 규칙
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:prettier/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    ecmaFeatures: { // ECMA스크립트의 언어 확장 기능 설정
      globalReturn: true, // 전역 스코프의 사용 여부
      impliedStrict: true, // Strict 모드 강제 여부
      jsx: true, // ECMA스크립트 규격의 JSX 사용 여부
    },
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react', 'simple-import-sort', '@typescript-eslint', 'prettier', 'react-hooks'],
  rules: {
    indent: ['error', 2, { SwitchCase: 1 }], // 띄어쓰기2칸, 스위치 구문 1칸
    'linebreak-style': ['error', 'unix'], // os별 개행 문자 처리
    quotes: ['error', 'single'], // 문자열 표시에 ‘ ’ 사용
    semi: ['error', 'always'], // 코드 마지막에 ; 사용
    'max-len': ['error', { code: 120 }], // 1줄 최대 120자까지
    'max-lines': ['error', { max: 500, skipBlankLines: true }], // 최대 500줄 을 넘지 않음
    'no-empty-function': 'off', // return 없는 함수 에러 표시 비활성화
    '@typescript-eslint/no-empty-function': 'off',
    '@typescript-eslint/no-misused-promises': [
      'error',
      {
        'checksVoidReturn': false
      } // promise 처리할 수 없는 코드 작성 불가, void return 확인 비활성화
    ],
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'default',
        format: ['camelCase'], // 모든 네이밍 기본은 카멜케이스
      },
      {
        selector: 'function',
        format: ['camelCase', 'PascalCase'], // 함수 네이밍은 카멜케이스, 파스칼 케이스만 가능
      },
      {
        selector: 'variable',
        format: ['camelCase', 'PascalCase', 'UPPER_CASE'], // 변수는 카멜케이스, 파스칼케이스, 대문자만 가능
      },
      {
        selector: 'variable',
        modifiers: ['destructured'], // 비구조화 할당 변수의 경우 제한사항 없음
        format: null,
      },
      {
        selector: 'enum',
        format: ['PascalCase'], // enum 형식은 파스칼케이스
      },
      {
        selector: 'enumMember', // enum의 멤버도 파스칼케이스
        format: ['PascalCase'],
      },
      {
        selector: 'parameter',
        format: ['camelCase'],
        leadingUnderscore: 'allow', // 파라미터는 카멜케이스 _ 접두어 사용 허용 강제성은 없음
      },
      {
        selector: 'typeLike',
        format: ['PascalCase'], // 타입 같은 형식은 파스칼케이스
      },
      {
        selector: 'typeProperty',
        format: ['PascalCase', 'camelCase'], // 타입 속성은 파스칼케이스, 카멜케이스
      },
      {
        selector: 'objectLiteralProperty',
        format: ['PascalCase', 'camelCase'], // 객체의 속성은 파스칼케이스, 카멜케이스
      },
    ],
    'react/display-name': 'off', // 컴포넌트 이름 지정 사용 안함
    'react/prop-types': 'off', // props에 타입 표시
    'simple-import-sort/imports': 'error', // import 자동 정렬 활성화
    'simple-import-sort/exports': 'error', // export 자동 정렬 활성화
    'curly': 'error', // 규칙은 제어문(if, else, for, while, do 등)의 본문을 작성할 때 중괄호 항상 사용
    'react-hooks/exhaustive-deps': 'warn', // hook 사용 시 필요한 종속성 사용여부 확인
  }, 
};
