const PostModel = require('../models/posts.model');

const getAll = async (req, res) => {
    try {
        const posts = await PostModel.selectAll();
        res.json(posts);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener los posts' });
    }
}

const getById = (req, res) => {
    // req.post lo deja preparado el middleware checkPostId
    res.json(req.post);
}

const create = async (req, res) => {
    try {
        const result = await PostModel.insert(req.body);
        const nuevoPost = await PostModel.selectById(result.insertId);
        res.status(201).json(nuevoPost);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al crear el post' });
    }
}

const edit = async (req, res) => {
    try {
        const { body, params: { postId } } = req;
        await PostModel.updateById(postId, body);
        const post = await PostModel.selectById(postId);
        res.json(post);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al actualizar el post' });
    }
}

const remove = async (req, res) => {
    try {
        const { postId } = req.params;
        await PostModel.deleteById(postId);
        res.json(req.post);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al eliminar el post' });
    }
}

module.exports = {
    getAll, getById, create, edit, remove
}