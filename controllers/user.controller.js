const User = require('../models/user.model');

// Obtener todos los usuarios
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios', error });
  }
};

const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const nuevoUsuario = await User.create(userData);
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario', error });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioEliminado = await User.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json({
      message: 'Usuario eliminado correctamente',
      usuarioEliminado,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar usuario', error });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body; // lo que quieras actualizar

    // Actualiza y devuelve el documento nuevo
    const usuarioActualizado = await User.findByIdAndUpdate(
      id,
      data,
      { new: true, runValidators: true }
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.status(200).json({
      message: 'Usuario actualizado correctamente',
      usuarioActualizado,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error al actualizar usuario', error });
  }
};


module.exports = {
  getAllUsers,
  createUser,
  deleteUser,
  updateUser,
};
