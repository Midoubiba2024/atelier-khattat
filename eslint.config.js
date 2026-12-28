'use strict';

const globals = require('globals');

const APP_FILES = [
  'src/app/01-base.js', 'src/app/02-data.js', 'src/app/03-state.js', 'src/app/04-engine.js',
  'src/app/05-gallery.js', 'src/app/06-scene.js', 'src/app/07-controls.js', 'src/app/08-text.js',
  'src/app/09-export.js', 'src/app/10-viewer.js', 'src/app/11-models.js', 'src/app/12-designs.js',
  'src/app/13-learn.js', 'src/app/14-start.js'
];

module.exports = [
  // Configuration de base pour tout le projet
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: { ...globals.browser, ...globals.node, ...globals.es2021 }
    },
    linterOptions: { reportUnusedDisableDirectives: false },
    rules: {
      'no-undef': 'error',
      'no-dupe-keys': 'error',
      'no-unreachable': 'error',
      'no-unused-vars': ['warn', { vars: 'all', args: 'none', caughtErrors: 'none', varsIgnorePattern: '^[A-Z_$][A-Z0-9_$]+$' }]
    }
  },
  // Les 14 modules de l'application partagent un scope global (IIFE) : on désactive no-undef
  // et on ignore les fonctions inter-fichiers signalées comme inutilisées par un seul fichier.
  {
    files: APP_FILES,
    languageOptions: {
      globals: Object.fromEntries([
        'K', 'KX', 'KM', 'KSH', 'KSHD', 'KFX', 'ORN', 'S', '$', '$$', 'txt', 'pv'
      ].map(n => [n, 'readonly']))
    },
    rules: {
      'no-undef': 'off',
      'no-unused-vars': ['warn', { vars: 'all', args: 'none', caughtErrors: 'none', varsIgnorePattern: '^' }]
    }
  },
  // Sources du moteur : variables globales qu'elles créent
  {
    files: ['src/*.js'],
    languageOptions: {
      globals: {
        Khatt: 'readonly', KhattExport: 'readonly', KhattShape: 'readonly',
        KhattOrn: 'readonly', KhattFX: 'readonly', KhattMockup: 'readonly',
        KX: 'readonly', K: 'readonly', KFX: 'readonly', KSH: 'readonly', KSHD: 'readonly'
      }
    }
  },
  // Outils Node
  {
    files: ['tools/*.js', 'build.js'],
    languageOptions: { sourceType: 'script' }
  },
  // Tests : navigateur + Node
  {
    files: ['tests/**/*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser, ...globals.es2021 } }
  }
];
