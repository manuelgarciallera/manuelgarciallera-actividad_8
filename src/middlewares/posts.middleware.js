const PostModel = require('../models/posts.model');

// Comprueba que el post existe y lo deja disponible en req.post
const checkPostId = async (req, res, next) => {
    const { postId } = req.params;
    const post = await PostModel.selectById(postId);

    if (!post) {
        return res.status(404).json({ message: 'No existe el post con ese ID' });
    }

    req.post = post;
    next();
}

module.exports = {
    checkPostId
}