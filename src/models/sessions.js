function createGame({db, name, version}) {
    const stmt = db.prepare('insert into games (name, version) values (?,?)');
    const res = stmt.run(name, version);
    return { id: res.lastInsertRowid, name, version };
}

function getGameByName({db, name}) {
    return db.prepare('select * from games where name = ?').get(name);
}

function gameExists(id) {

}

function createSession({date, game, players, notes}) {

}

export default {createGame, getGameByName};