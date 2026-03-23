import csv from 'csv-parser';
import { Buffer } from 'node:buffer';
import { Readable } from 'node:stream';
import { type Request } from 'express';

import {type Raw} from '../types.ts';

export const convertCSV = async <DataRow>(request: Request): Promise<Raw<DataRow>[]> => {
    const reqBuffer = request.file?.buffer;

    if (!reqBuffer) {
        throw Error('No file found')
    }

    const buffer = Buffer.from(reqBuffer);
    const stream = Readable.from(buffer);

    const parser = stream.pipe(csv({headers: false}));

    const rows = [];

    for await (const chunk of parser) {
        rows.push(chunk)
    }

    return rows
}