const path = require('path');

module.exports = {
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'br'],
  },
  localePath: path.resolve('./public/locales'),
};
