import {isFunction, isRegExp, isString, difference} from 'lodash-es';

import { type DataRow } from '../types.ts';

type Validator = Function | string | RegExp;

interface GetValidatorParams {
    key: string
    validators: {[key: string]: Validator}
}

const _getValidator = ({key, validators}: GetValidatorParams): Validator | undefined => {
    const validator = validators[key];

    if (isString(validator) && validator.startsWith('_')) {
        return validators[validator.slice(1)]
    }

    return validator;
}

interface ValidateParams {
    key: string
    value: any
    validator: Validator
}

const _validate = ({key, value, validator}: ValidateParams) => {
    try {
        if (!validator) {
            return
        }

        if (isFunction(validator) && !validator(value)) {
            throw new Error()
        }

        if (isRegExp(validator) && !validator.test(value)) {
            throw new Error()
        }
    } catch {
        throw new Error(`Invalid value ${value} for key ${key}.`)
    }
}

interface Params {
    data: DataRow[],
    headers: string[],
    validators?: {[key: string]: Validator}
}

export const validateData = ({
    data,
    headers,
    validators = {},
}: Params) => {
    data.forEach(row => {
        const missingHeaders = difference(headers, Object.keys(row));

        if (missingHeaders.length) {
            throw Error(`Missing headers: ${missingHeaders.join(', ')}`)
        }

        Object.entries(row).forEach(([key, value]) => {
            if (!headers.includes(key)) {
                throw Error(`Unrecognized header ${key}`)
            }

            const validator = _getValidator({key, validators});

            if (validator) {
                _validate({key, value, validator});
            }
        });
    })
}