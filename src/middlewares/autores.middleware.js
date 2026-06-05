const AutorModel = require('../models/autores.model');

// Comprueba que el autor existe y lo deja disponible en req.autor
const checkAutorId = async (req, res, next) => {
    const { autorId } = req.params;
    const autor = await AutorModel.selectById(autorId);

    if (!autor) {
        return res.status(404).json({ message: 'No existe el autor con ese ID' });
    }

    req.autor = autor;
    next();
}

module.exports = {
    checkAutorId
}