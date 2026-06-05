const AutorModel = require('../models/autores.model');
const PostModel = require('../models/posts.model');

const getAll = async (req, res) => {
    try {
        const autores = await AutorModel.selectAll();
        res.json(autores);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener los autores' });
    }
}

const getById = (req, res) => {
    // req.autor lo deja preparado el middleware checkAutorId
    res.json(req.autor);
}

// Recupera todos los posts escritos por un autor concreto
const getPosts = async (req, res) => {
    try {
        const posts = await PostModel.selectByAutorId(req.autor.id);
        res.json({ autor: req.autor, posts });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener los posts del autor' });
    }
}

const create = async (req, res) => {
    try {
        const result = await AutorModel.insert(req.body);
        const nuevoAutor = await AutorModel.selectById(result.insertId);
        res.status(201).json(nuevoAutor);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al crear el autor' });
    }
}

const edit = async (req, res) => {
    try {
        const { body, params: { autorId } } = req;
        await AutorModel.updateById(autorId, body);
        const autor = await AutorModel.selectById(autorId);
        res.json(autor);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al actualizar el autor' });
    }
}

const remove = async (req, res) => {
    try {
        const { autorId } = req.params;
        await AutorModel.deleteById(autorId);
        res.json(req.autor);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al eliminar el autor' });
    }
}

module.exports = {
    getAll, getById, getPosts, create, edit, remove
}