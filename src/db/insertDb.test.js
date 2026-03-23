import {expect, test, describe, vi, afterEach, beforeEach} from 'vitest';
import db from './db.ts';
import { insertDb } from './insertDb';

vi.mock(import('./db.ts'), () => ({
    default: {
        exec: vi.fn()
    },
}))

describe('insertDb', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('inserts generated query with createdAt', () => {
        vi.setSystemTime(new Date(2026, 4, 13, 0, 0))
        insertDb({
            table: 'record',
            data: {
                source: 'sourceAccount',
                destination: 'destinationAccount',
                amount: 500
            }
        })
        expect(db.exec).toHaveBeenCalledWith(
            "insert into `record` (`amount`, `createdAt`, `destination`, `source`) " +
            "values (500, 'Tue, 12 May 2026 14:00:00 GMT', 'destinationAccount', 'sourceAccount')"
        )
    })
})
