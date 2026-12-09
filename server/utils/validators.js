/**
 * Field validation rules. The rules themselves live in the
 * @alpha-tronex/quiz-shared package, which the web and mobile clients also
 * use, so all three agree on what a valid username, email, phone, etc. is.
 * Change a rule there, not here.
 */
const {
  validateUsername,
  validatePassword,
  validateEmail,
  validatePhone,
  validateName,
  validateUserType,
  validateZipCode,
  validateRequiredFields
} = require('@alpha-tronex/quiz-shared');

module.exports = {
  validateUsername,
  validatePassword,
  validateEmail,
  validatePhone,
  validateName,
  validateUserType,
  validateZipCode,
  validateRequiredFields
};
