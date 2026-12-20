function createGame({name, version}) {

}

function getGameByName({db, name}) {
    return db.prepare('select * from games where name = ?').get(name);
}

function gameExists(id) {

}

function createSession({date, game, players, notes}) {

}
