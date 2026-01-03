/**
 * Generates random email
 */
export function generateRandomEmail(prefix = 'user'): string {
    return `${prefix}_${Date.now()}@test.com`;
  }
  
  /**
   * Generates random string
   */
  export function generateRandomString(length = 8): string {
    return Math.random().toString(36).substring(2, 2 + length);
  }
  
  /**
   * Generates random number in range
   */
  export function generateRandomNumber(min = 1000, max = 9999): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  