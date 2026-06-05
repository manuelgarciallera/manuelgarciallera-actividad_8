const db = require('../config/db');

const selectAll = async () => {
    const [rows] = await db.query('SELECT * FROM autores ORDER BY nombre');
    return rows;
}

const selectById = async (autorId) => {
    const [rows] = await db.query('SELECT * FROM autores WHERE id = ?', [autorId]);
    if (rows.length === 0) return null;
    return rows[0];
}

const insert = async ({ nombre, email, imagen }) => {
    const [result] = await db.query(
        'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)',
        [nombre, email, imagen ?? null]
    );
    return result;
}

const updateById = async (autorId, { nombre, email, imagen }) => {
    const [result] = await db.query(
        'UPDATE autores SET nombre = ?, email = ?, imagen = ? WHERE id = ?',
        [nombre, email, imagen ?? null, autorId]
    );
    return result;
}

const deleteById = async (autorId) => {
    const [result] = await db.query('DELETE FROM autores WHERE id = ?', [autorId]);
    return result;
}

module.exports = {
    selectAll, selectById, insert, updateById, deleteById
}