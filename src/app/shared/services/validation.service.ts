import { Injectable } from '@angular/core';
import {
  validateUsername,
  validatePassword,
  validateEmail,
  validatePhone,
  validateName,
  validateUserType,
  validateZipCode,
  validateRequiredFields,
  validateForm,
  FormValidationInput,
  FormValidationResult,
  ValidationResult
} from '@alpha-tronex/quiz-shared';

export type { ValidationResult } from '@alpha-tronex/quiz-shared';

/**
 * Injectable wrapper around the validation rules in
 * @alpha-tronex/quiz-shared, which the API and the mobile app use too.
 * Change a rule in the package, not here.
 */
@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  validateUsername(username: string): ValidationResult {
    return validateUsername(username);
  }

  validatePassword(password: string): ValidationResult {
    return validatePassword(password);
  }

  validateEmail(email: string): ValidationResult {
    return validateEmail(email);
  }

  validatePhone(phone: string): ValidationResult {
    return validatePhone(phone);
  }

  validateName(name: string, fieldName: string = 'Name'): ValidationResult {
    return validateName(name, fieldName);
  }

  validateUserType(type: string): ValidationResult {
    return validateUserType(type);
  }

  validateZipCode(zipCode: string): ValidationResult {
    return validateZipCode(zipCode);
  }

  validateRequiredFields(fields: { [key: string]: any }, requiredFields: string[]): string[] {
    return validateRequiredFields(fields, requiredFields);
  }

  validateForm(formData: FormValidationInput): FormValidationResult {
    return validateForm(formData);
  }
}
