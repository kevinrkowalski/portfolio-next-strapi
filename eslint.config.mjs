import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'

const eslintConfig = [
  ...nextCoreWebVitals,
  { ignores: ['.next/**', 'out/**', 'node_modules/**', 'public/**'] },
  { rules: { 'react/no-unescaped-entities': 'off' } },
]

export default eslintConfig
