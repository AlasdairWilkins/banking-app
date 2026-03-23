import express from 'express';
import multer from 'multer';
import {isNumber} from 'lodash-es';

import { convertCSV, handleTransaction, processData, validateData } from './utils/index.ts';
import { type AccountBalance, type Transaction, type Raw } from './types.ts';
import { insertDb } from './db/index.ts';

const storage = multer.memoryStorage();
const upload = multer({ storage })

const app = express();
const PORT = 3000;

app.post(
    '/upload-transactions', 
    upload.single('file'), 
    async (request, response) => {
        try {
            const data: Raw<Transaction>[] = await convertCSV<Transaction>(request)

            const headers = ['source', 'destination', 'amount'];

            const processedData: Transaction[] = processData({
                data,
                headers,
                transformers: {
                    amount: parseFloat,
                },
            }) as Transaction[];

            validateData({
                data: processedData,
                headers,
                validators: {
                    source: /\d{16}/,
                    destination: '_source',
                    amount: isNumber,
                }
            })

            processedData.forEach(handleTransaction)
            
            return response.status(200).send({ok: true})

        } catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown error'
            return response.status(400).json({message})
        }
    }
);

app.post(
    '/upload-account-balances', 
    upload.single('file'), 
    async (request, response) => {
        try {
            const data: Raw<AccountBalance>[] = await convertCSV<AccountBalance>(request)

            const headers = ['account', 'balance'];

            const processedData: AccountBalance[] = processData({
                data,
                headers,
                transformers: {
                    balance: parseFloat,
                },
            }) as AccountBalance[];

            validateData({
                data: processedData,
                headers,
                validators: {
                    account: /\d{16}/,
                    amount: isNumber,
                }
            })

            processedData.forEach(data => {
                insertDb({table: 'balance', data})
            })
            
            return response.status(200).send({ok: true})
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown error'
            return response.status(400).json({message})
        }
    }
);

app.listen(PORT, () => {
    console.log('Database created')
    console.log(`Server running on port ${PORT}`)
})