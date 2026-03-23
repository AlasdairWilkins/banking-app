import {expect, test, describe} from 'vitest';
import {isNumber} from 'lodash-es';

import {validateData} from './validateData.ts';

const data = [
  {
    source: '1111234522226789',
    destination: '1212343433335665',
    amount: 500
  },
  {
    source: '3212343433335755',
    destination: '2222123433331212',
    amount: 1000
  },
  {
    source: '3212343433335755',
    destination: '1111234522226789',
    amount: 320.5
  },
  {
    source: '1111234522221234',
    destination: '1212343433335665',
    amount: 25.6
  }
];

describe('validateData', () => {
    test('fails validation if missing header', () => {
        expect(() => validateData({
            data,
            headers: ['source', 'destination', 'amount', 'additionalRequiredHeader'],
        })).toThrow('Missing headers: additionalRequiredHeader');
    })

    test('fails validation if unrecognized header included', () => {
        expect(() => validateData({
            data: data.map(row => ({...row, additionalHeader: 'mock'})),
            headers: ['source', 'destination', 'amount'],
        })).toThrow('Unrecognized header additionalHeader');
    })

    test('fails validation if value fails regex validator', () => {
        expect(() => validateData({
            // Source account ID is now 8 digits instead of required 16
            data: data.map(row => ({...row, source: '12345678'})),
            headers: ['source', 'destination', 'amount'],
            validators: {source: /\d{16}/}
        })).toThrow('Invalid value 12345678 for key source.');
    })

    test('fails validation if value fails function validator', () => {
        expect(() => validateData({
            // Amount is now a string instead of expected number
            data: data.map(row => ({...row, amount: row.amount.toString()})),
            headers: ['source', 'destination', 'amount'],
            validators: {amount: isNumber}
        })).toThrow('Invalid value 500 for key amount.');
    })

    test('fails validation of validator that shadows another', () => {
        expect(() => validateData({
            // Destination account ID is now 8 digits instead of required 16
            data: data.map(row => ({...row, destination: '12345678'})),
            headers: ['source', 'destination', 'amount'],
            // Destination shadows the source validator
            validators: {source: /\d{16}/, destination: '_source'}
        })).toThrow('Invalid value 12345678 for key destination.');
    })

    test('passes validation without validators', () => {
        expect(() => validateData({
            data: data,
            headers: ['source', 'destination', 'amount'],
        })).not.toThrow();
    })

    test('passes validation with validators', () => {
        expect(() => validateData({
            data: data,
            headers: ['source', 'destination', 'amount'],
            validators: {source: /\d{16}/, destination: '_source', amount: isNumber}
        })).not.toThrow();
    })
})