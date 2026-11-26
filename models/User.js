// const { type } = require('@testing-library/user-event/dist/type');
const mongoose = require('mongoose');
const {ObjectId} = mongoose.Schema.Types

const { Schema } = mongoose;

const UserSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    }
});
const User = mongoose.model('User', UserSchema);
module.exports = User;