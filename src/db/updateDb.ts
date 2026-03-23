import db from './db.ts';
import knex from './knex.ts';

import {type AccountBalance, type Transaction} from '../types.ts';

type Params = {
    table: 'balance'
    data: Partial<AccountBalance>
    where: Partial<AccountBalance>
} | {
    table: 'record'
    data: Partial<Transaction>
    where: Partial<Transaction>
}

export const updateDb = ({
    table,
    data,
    where,
}: Params) => {
    const query = knex(table).where(where).update({...data, updatedAt: (new Date()).toUTCString()}).toQuery();

    db.exec(query);
}