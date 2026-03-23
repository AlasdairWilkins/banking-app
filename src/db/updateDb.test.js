import {expect, test, describe, vi, afterEach, beforeEach} from 'vitest';
import db from './db.ts';
import { updateDb } from './updateDb.ts';

vi.mock(import('./db.ts'), () => ({
    default: {
        exec: vi.fn()
    },
}))

describe('updateDb', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.resetAllMocks();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test('updates generated query with createdAt', () => {
        vi.setSystemTime(new Date(2026, 4, 13, 1, 0))
        updateDb({
            table: 'record',
            where: {
                account: 'destinationAccount',
            },
            data: {
                amount: 750
            }
        })
        expect(db.exec).toHaveBeenCalledWith(
            "update `record` set `amount` = 750, `updatedAt` = " +
            "'Tue, 12 May 2026 15:00:00 GMT' where `account` = 'destinationAccount'"
        )
    })
})
