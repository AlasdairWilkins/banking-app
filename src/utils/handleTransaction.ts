import { insertDb, selectDb, updateDb } from '../db/index.ts';
import { type AccountBalance, type Transaction } from '../types.ts';



export const handleTransaction = (data: Transaction) => {
    const { source, destination, amount } = data;
    const { balance: sourceBalance } = selectDb({ 
        table: 'balance', 
        where: { account: data.source }, 
        single: true 
    }) as AccountBalance;

    if (sourceBalance < amount) {
        throw Error(`Insufficient funds for account ${source}`)
    }

    const { balance: destinationBalance } = selectDb({ 
        table: 'balance', 
        where: { account: data.destination }, 
        single: true 
    }) as AccountBalance;

    insertDb({ table: 'record', data });
    updateDb({ table: 'balance', where: { account: source }, data: { balance: sourceBalance - amount } });
    updateDb({ table: 'balance', where: { account: destination }, data: { balance: destinationBalance + amount } })
}