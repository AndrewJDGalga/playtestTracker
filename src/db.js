import { Database } from 'node:sqlite';

const db = new Database('playtests.db');

db.exec('pragma foreign_keys = ON');

//init --games before sessions so 1 statement
db.exec(`
    create table if not exists games
    (
        id      integer primary key autoincrement,
        name    text not null unique,
        version real not null
    );
    create table if not exists sessions
    (
        id      integer primary key autoincrement,
        date    text not null,
        players text not null,
        notes   text not null,
        foreign key (game_id) references games(id)
    );
`);

export default db;