const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        phone: { type: String, required: true, unique: true, trim: true },
        bio: { type: String, default: '' },
        avatar: { type: String, default: '' },
        location: { type: String, default: '' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);