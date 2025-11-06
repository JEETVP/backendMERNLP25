const express = require('express');
const router = express.Router();
const { getAllUsers, createUser, deleteUser, updateUser } = require('../controllers/user.controller');

// Ruta para obtener todos los usuarios
router.get('/all', getAllUsers);

// Ruta para crear un nuevo usuario
router.post('/add', createUser);

//Ruta para eliminar un usuario
router.delete ('/delete/:id', deleteUser)

//Ruta para actualizar usuario
router.put ('/update/:id', updateUser);
module.exports = router;
