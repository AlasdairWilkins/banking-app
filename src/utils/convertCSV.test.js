import {expect, test, describe} from 'vitest';
import fs from 'node:fs';

import {convertCSV} from './convertCSV.ts';

describe('convertCSV', () => {
    test('converts CSV to JS object', async () => {
        const buffer = fs.readFileSync('src/mocks/account_balances.csv');

        const convertedResult = await convertCSV({file: {buffer}});

        expect(convertedResult).toStrictEqual([
            { '0': '1111234522226789', '1': '5000.00' },
            { '0': '1111234522221234', '1': '10000.00' },
            { '0': '2222123433331212', '1': '550.00' },
            { '0': '1212343433335665', '1': '1200.00' },
            { '0': '3212343433335755', '1': '50000.00' }
        ])
    })

    test('errors if file buffer missing', async () => {
        await expect(convertCSV({file: undefined})).rejects.toThrow('No file found')
    })
})