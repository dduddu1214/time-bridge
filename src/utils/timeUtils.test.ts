import { describe, it, expect } from 'vitest';
import { formatTime, getTimePeriod, isWeekend, getCurrentTimeInTimezone } from './timeUtils';

describe('formatTime', () => {
  it('formats in 24-hour mode', () => {
    const date = new Date(2024, 0, 15, 14, 30, 45);
    const result = formatTime(date, true);
    expect(result).toContain('14');
    expect(result).toContain('30');
    expect(result).toContain('45');
  });

  it('formats in 12-hour mode', () => {
    const date = new Date(2024, 0, 15, 14, 30, 45);
    const result = formatTime(date, false);
    expect(result).toMatch(/2:30:45\s*PM/i);
  });

  it('handles midnight in 24-hour mode', () => {
    const date = new Date(2024, 0, 15, 0, 0, 0);
    const result = formatTime(date, true);
    expect(result).toContain('00');
  });
});

describe('getTimePeriod', () => {
  it('returns work for 9-17', () => {
    expect(getTimePeriod(new Date(2024, 0, 15, 9, 0))).toBe('work');
    expect(getTimePeriod(new Date(2024, 0, 15, 12, 0))).toBe('work');
    expect(getTimePeriod(new Date(2024, 0, 15, 17, 59))).toBe('work');
  });

  it('returns evening for 18-21', () => {
    expect(getTimePeriod(new Date(2024, 0, 15, 18, 0))).toBe('evening');
    expect(getTimePeriod(new Date(2024, 0, 15, 21, 59))).toBe('evening');
  });

  it('returns night for 22-5', () => {
    expect(getTimePeriod(new Date(2024, 0, 15, 22, 0))).toBe('night');
    expect(getTimePeriod(new Date(2024, 0, 15, 23, 59))).toBe('night');
    expect(getTimePeriod(new Date(2024, 0, 15, 0, 0))).toBe('night');
    expect(getTimePeriod(new Date(2024, 0, 15, 5, 59))).toBe('night');
  });

  it('returns morning for 6-8', () => {
    expect(getTimePeriod(new Date(2024, 0, 15, 6, 0))).toBe('morning');
    expect(getTimePeriod(new Date(2024, 0, 15, 8, 59))).toBe('morning');
  });
});

describe('isWeekend', () => {
  it('returns true for Saturday', () => {
    // 2024-01-13 is Saturday
    expect(isWeekend(new Date(2024, 0, 13))).toBe(true);
  });

  it('returns true for Sunday', () => {
    // 2024-01-14 is Sunday
    expect(isWeekend(new Date(2024, 0, 14))).toBe(true);
  });

  it('returns false for weekdays', () => {
    // 2024-01-15 is Monday
    expect(isWeekend(new Date(2024, 0, 15))).toBe(false);
    // 2024-01-17 is Wednesday
    expect(isWeekend(new Date(2024, 0, 17))).toBe(false);
  });
});

describe('getCurrentTimeInTimezone', () => {
  it('returns a valid Date for known timezone', () => {
    const result = getCurrentTimeInTimezone('America/New_York');
    expect(result).toBeInstanceOf(Date);
    expect(result.getTime()).not.toBeNaN();
  });

  it('returns different times for different timezones', () => {
    const ny = getCurrentTimeInTimezone('America/New_York');
    const tokyo = getCurrentTimeInTimezone('Asia/Tokyo');
    // Tokyo is always ahead of NY — comparing hours should differ
    expect(ny.getTime()).not.toBe(tokyo.getTime());
  });
});
