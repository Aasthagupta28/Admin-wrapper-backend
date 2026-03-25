const typescriptEslintParser = require('@typescript-eslint/parser')

const config = [
  {
    files: ['{src,apps,libs,test}/**/*.ts'],
    languageOptions: {
      parser: typescriptEslintParser,
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        project: './tsconfig.json' // Ensure this path is correct
      }
    },
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      spellcheck: require('eslint-plugin-spellcheck') // Add this line
    },
    rules: {
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'default',
          format: ['strictCamelCase']
        },
        {
          selector: ['class'],
          format: ['StrictPascalCase']
        },
        {
          selector: ['interface'],
          format: ['StrictPascalCase']
        },
        {
          selector: ['variable'],
          format: ['UPPER_CASE', 'strictCamelCase']
        },
        {
          selector: ['objectLiteralProperty', 'classProperty'],
          format: ['snake_case', 'strictCamelCase', 'UPPER_CASE']
        }
      ],
      'spellcheck/spell-checker': [ // Add spell-check rule
        'error',
        {
          comments: true,
          strings: true,
          identifiers: true,
          skipWordIfMatch: [
            /orm/i,
            /varchar/i,
            /smallint/i,
            /datetime/i,
            /nullable/i,
            /dotenv/i,
            /postgre/i,
            /typeorm/i,
            /ssl/i,
            /aggregator/i,
            /enum/i,
            /enum/i,
            /frontend/i,
            /fe/i,
            /Liknoss/i,
            /Onboard/i,
            /cron/i,
            /url/i,
            /ip/i,
            /csv/i,
            /grp/i,
            /acc/i,
            /jsonb/i,
            /gtfs/i,
            /bool/i,
            /paypal/i,
            /sel/i,
            /str/i,
            /infact/i,
            /tnc/i,
            /cretus/i,
            /decrypt/i,
            /dto/i,
            /cxl/i,
            /crs/i,
            /iban/i,
            /bic/i,
            /pdf/i,
            /lang/i,
            /otp/i,
            /athens/i,
            /cancelled/i,
            /veh/i,
            /sms/i,
            /customer’s/i
          ]
        }
      ]
    },
    ignores: [
      '.eslintrc.js',
      '*.enums.ts',
      '**/migrations/*.ts'
    ]
  }
]

// Export the config
module.exports = config
