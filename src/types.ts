export interface Transaction {
    source: string
    destination: string
    amount: number
}

export interface AccountBalance {
    account: string
    balance: number
}

export type Raw<T> = {[P in keyof T]: string}

export type DataRow = {[k: string]: any}

