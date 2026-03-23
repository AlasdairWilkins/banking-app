import db from './db.ts';
import knex from './knex.ts';

import {type AccountBalance, type Transaction} from '../types.ts';

type Params = {
    table: 'balance',
    data: AccountBalance
} | {
    table: 'record',
    data: Transaction
}

export const insertDb = ({
    table,
    data,
}: Params) => {
    const query = knex(table).insert({...data, createdAt: (new Date()).toUTCString()}).toQuery();

    db.exec(query);
}