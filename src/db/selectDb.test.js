import {expect, test, describe, vi, afterEach} from 'vitest';
import db from './db.ts';
import { selectDb } from './selectDb.ts';

vi.mock(import('./db.ts'), () => ({
    default: {
        prepare: vi.fn()
    }
}))

const getMockStatement = () => ({get: vi.fn(), all: vi.fn()});

describe('selectDb', () => {
    afterEach(() => {
      vi.resetAllMocks()
    });

    test('selects single record using generated query', () => {
        const mockStatement = getMockStatement();
        db.prepare.mockReturnValue(mockStatement);

        selectDb({
            table: 'record',
            where: {
                account: 'testAccount',
            },
            single: true,
        })
        expect(db.prepare).toHaveBeenCalledWith("select * from `record` where `account` = 'testAccount'");

        expect(mockStatement.get).toHaveBeenCalled();
    })

    test('selects multiple records using generated query', () => {
        const mockStatement = getMockStatement();
        db.prepare.mockReturnValue(mockStatement);

        selectDb({
            table: 'balance',
            where: {
                source: 'testAccount',
            },
            single: false,
        })
        expect(db.prepare).toHaveBeenCalledWith("select * from `balance` where `source` = 'testAccount'");

        expect(mockStatement.all).toHaveBeenCalled();
    })

    test('selects multiple records as default option using generated query', () => {
        const mockStatement = getMockStatement();
        db.prepare.mockReturnValue(mockStatement);

        selectDb({
            table: 'balance',
            where: {
                source: 'testAccount',
            },
        })
        expect(db.prepare).toHaveBeenCalledWith("select * from `balance` where `source` = 'testAccount'");

        expect(mockStatement.all).toHaveBeenCalled();
    })
})
