const yup = require('yup');

const postSchema = yup.object({
    titulo: yup.string()
        .trim()
        .required('El campo titulo es requerido'),
    descripcion: yup.string()
        .trim()
        .required('El campo descripcion es requerido'),
    categoria: yup.string()
        .trim()
        .required('El campo categoria es requerido'),
    fecha_creacion: yup.date()
        .typeError('La fecha de creacion no tiene un formato valido'),
    autor_id: yup.number()
        .typeError('El autor_id debe ser un numero')
        .integer('El autor_id debe ser un numero entero')
        .required('El autor_id es requerido')
});

module.exports = { postSchema }