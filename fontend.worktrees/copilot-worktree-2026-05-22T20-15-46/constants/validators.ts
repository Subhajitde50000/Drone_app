/**
 * AeroCommand Validators
 * Validation functions for common patterns
 */

export const validators = {
  /**
   * Check if value is empty
   */
  isEmpty: (value: any): boolean => {
    return (
      value === null ||
      value === undefined ||
      (typeof value === 'string' && value.trim() === '') ||
      (Array.isArray(value) && value.length === 0)
    );
  },

  /**
   * Check if email is valid
   */
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Check if number is in range
   */
  isInRange: (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
  },

  /**
   * Check if string has minimum length
   */
  hasMinLength: (value: string, min: number): boolean => {
    return value.length >= min;
  },

  /**
   * Check if string has maximum length
   */
  hasMaxLength: (value: string, max: number): boolean => {
    return value.length <= max;
  },

  /**
   * Check if string contains only alphanumeric characters
   */
  isAlphanumeric: (value: string): boolean => {
    return /^[a-zA-Z0-9]*$/.test(value);
  },

  /**
   * Check if number is integer
   */
  isInteger: (value: any): boolean => {
    return Number.isInteger(value);
  },

  /**
   * Check if object is empty
   */
  isObjectEmpty: (obj: any): boolean => {
    return Object.keys(obj).length === 0;
  },
};
