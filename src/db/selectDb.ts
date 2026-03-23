import db from './db.ts';
import knex from './knex.ts';

import {type AccountBalance, type Transaction} from '../types.ts';

type Params = {
    table: 'balance',
    where: Partial<AccountBalance>
    single?: boolean
} | {
    table: 'record',
    where: Partial<Transaction>
    single?: boolean
}

export const selectDb = ({
    table,
    where,
    single=false,
}: Params) => {
    const query = knex.select('*').from(table).where(where).toQuery();

    const statement = db.prepare(query);
    return single ? statement.get() : statement.all();
}
