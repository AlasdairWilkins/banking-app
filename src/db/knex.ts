import knexBase from "knex";

const knex = knexBase({client: 'better-sqlite3'})

export default knex;