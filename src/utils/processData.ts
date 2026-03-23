import {mapKeys, mapValues} from 'lodash-es';

import {type DataRow, type Raw} from '../types.ts';


interface Params {
    data: Raw<DataRow>[]
    headers: string[]
    transformers?: Partial<{
        [Property in keyof DataRow]: (property: Raw<DataRow>[Property]) => DataRow[Property]
    }>
}

export const processData = ({
    data,
    headers,
    transformers = {},
}: Params): DataRow[] => data
    .map(row => mapKeys(row, (__, key) => {
        return headers[parseInt(key)]
    }))
    .map(row => mapValues(row, (value, key) => {
        const transformer = transformers[key];

        if (!transformer) {
            return value
        }

        return transformer(value);
    }));