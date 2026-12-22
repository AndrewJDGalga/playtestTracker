import { expect } from 'chai';
import { Database } from 'node:sqlite';
import { createGame, getGameByName } from '../../src/models/sessions.js';

describe('createGame', ()=>{
    let db;
    beforeEach(()=>{
        db = new Database(':memory:');
        db.exec(`
            create table if not exists games
            (
                id      integer primary key autoincrement,
                name    text not null unique,
                version real not null
            );
        `);
    });

    it('returns the new entry', ()=>{
        const res = createGame(db, "Some Game", 1.0);
        expect(res).to.not.be.undefined;
        expect(res.name).to.equal("Some Game");
    });
});

describe('getGameByName', ()=>{
    let db;

    beforeEach(()=>{
        db = new Database(':memory:');
        db.exec(`
            create table if not exists games
            (
                id      integer primary key autoincrement,
                name    text not null unique,
                version real not null
            );
        `);
    });

    it('returns the maching game when exists', ()=>{
        let gameName = 'Test Game';

        db.prepare('insert into games (name, version) values (?,?)').run(gameName, 0.1);

        const res = getGameByName(db, gameName);
        expect(res).to.not.be.undefined;
        expect(res.name).to.equal(gameName);
    });

    it('returns undefined when no match', ()=>{
        const res = getGameByName(db, "Doesn't Exist");
        expect(res).to.be.undefined;
    });
});