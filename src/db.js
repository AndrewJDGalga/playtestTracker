import { Database } from 'node:sqlite';

const db = new Database('playtests.db');

//init
db.exec(`
    create table if not exists sessions
    (
        id      integer primary key autoincrement,
        date    text not null,
        players text not null,
        notes   text
    )
`);

export default db;