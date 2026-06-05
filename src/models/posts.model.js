const db = require('../config/db');

// Cada post se devuelve junto con TODOS los datos de su autor (INNER JOIN)
const SELECT_POSTS = `
    SELECT
        p.id, p.titulo, p.descripcion, p.fecha_creacion, p.categoria, p.creado_en,
        a.id AS autor_id, a.nombre AS autor_nombre, a.email AS autor_email, a.imagen AS autor_imagen
    FROM posts AS p
    INNER JOIN autores AS a ON p.autor_id = a.id
`;

// Da forma a la fila: anida los datos del autor dentro del post
const mapPost = (row) => ({
    id: row.id,
    titulo: row.titulo,
    descripcion: row.descripcion,
    fecha_creacion: row.fecha_creacion,
    categoria: row.categoria,
    creado_en: row.creado_en,
    autor: {
        id: row.autor_id,
        nombre: row.autor_nombre,
        email: row.autor_email,
        imagen: row.autor_imagen
    }
});

const selectAll = async () => {
    const [rows] = await db.query(`${SELECT_POSTS} ORDER BY p.fecha_creacion DESC`);
    return rows.map(mapPost);
}

const selectById = async (postId) => {
    const [rows] = await db.query(`${SELECT_POSTS} WHERE p.id = ?`, [postId]);
    if (rows.length === 0) return null;
    return mapPost(rows[0]);
}

// Posts de un autor concreto (tambien con los datos del autor)
const selectByAutorId = async (autorId) => {
    const [rows] = await db.query(`${SELECT_POSTS} WHERE p.autor_id = ? ORDER BY p.fecha_creacion DESC`, [autorId]);
    return rows.map(mapPost);
}

const insert = async ({ titulo, descripcion, categoria, autor_id, fecha_creacion }) => {
    const [result] = await db.query(
        `INSERT INTO posts (titulo, descripcion, categoria, autor_id, fecha_creacion)
         VALUES (?, ?, ?, ?, COALESCE(?, NOW()))`,
        [titulo, descripcion, categoria, autor_id, fecha_creacion ?? null]
    );
    return result;
}

const updateById = async (postId, { titulo, descripcion, categoria, autor_id, fecha_creacion }) => {
    const [result] = await db.query(
        `UPDATE posts
         SET titulo = ?, descripcion = ?, categoria = ?, autor_id = ?, fecha_creacion = COALESCE(?, fecha_creacion)
         WHERE id = ?`,
        [titulo, descripcion, categoria, autor_id, fecha_creacion ?? null, postId]
    );
    return result;
}

const deleteById = async (postId) => {
    const [result] = await db.query('DELETE FROM posts WHERE id = ?', [postId]);
    return result;
}

module.exports = {
    selectAll, selectById, selectByAutorId, insert, updateById, deleteById
}