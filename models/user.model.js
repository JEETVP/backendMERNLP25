const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
  name: { type: String, required: true },
  lastName: { type: String, required: true },
  nickName: { type: String, required: true, unique: true },
  email: { type: String },
  password: { type: String },
  status: { type: Boolean, default: true },
});

const User = mongoose.model('User', UserSchema);

module.exports = User;
