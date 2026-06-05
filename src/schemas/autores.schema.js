const yup = require('yup');

const autorSchema = yup.object({
    nombre: yup.string()
        .trim()
        .required('El campo nombre es requerido'),
    email: yup.string()
        .trim()
        .email('El campo email tiene un formato incorrecto')
        .required('El campo email es requerido'),
    imagen: yup.string()
        .trim()
        .url('El campo imagen debe ser una URL valida')
});

module.exports = { autorSchema }