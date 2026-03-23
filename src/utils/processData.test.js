import {expect, test, describe} from 'vitest';

import {processData} from './processData.ts';

const data = [
    { '0': '1111234522226789', '1': '5000.00' },
    { '0': '1111234522221234', '1': '10000.00' },
    { '0': '2222123433331212', '1': '550.00' },
    { '0': '1212343433335665', '1': '1200.00' },
    { '0': '3212343433335755', '1': '50000.00' }
]

describe('processData', () => {
    test('process headers', () => {
        const processedResult = processData({
            data,
            headers: ['account', 'balance'],
        });

        expect(processedResult).toStrictEqual([
            { account: '1111234522226789', balance: '5000.00' },
            { account: '1111234522221234', balance: '10000.00' },
            { account: '2222123433331212', balance: '550.00' },
            { account: '1212343433335665', balance: '1200.00' },
            { account: '3212343433335755', balance: '50000.00' }
        ])
    })

    test('transforms value', () => {
        const processedResult = processData({
            data,
            headers: ['account', 'balance'],
            transformers: {balance: parseFloat}
        });

        expect(processedResult).toStrictEqual([
            { account: '1111234522226789', balance: 5000 },
            { account: '1111234522221234', balance: 10000 },
            { account: '2222123433331212', balance: 550 },
            { account: '1212343433335665', balance: 1200 },
            { account: '3212343433335755', balance: 50000 },
        ])
    })
})