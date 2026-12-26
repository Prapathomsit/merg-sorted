import { test, expect } from 'vitest';
import { merge } from '../src/merge.js';

test('merge 3 collections', () => {
    const result = merge([1, 4], [2, 6], [5, 3]);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
});

test('duplicate numbers', () => {
    const result = merge([1, 2], [2, 3], [3, 1]);
    expect(result).toEqual([1, 1, 2, 2, 3, 3]);
});

test('empty arrays', () => {
    const result = merge([], [], []);
    expect(result).toEqual([]);
});