const mongoose = requred('mongoose');
const profileSchema = new mongoose.Schema(
    {
        name: { type: String,required: true, trim: true },
        email: { type: String,required: true, unique: true, lowercase: true},
        phone: { type: Number,required: true, unique: true, default: ' '},
        bio: { type: String, default: ' ' },
        avtar:{ type: String, default: ' '},
        locatin:{ type: String, default: ' '},
    },
    {trimstamps: true}
);

module.exports = mongoose('Profile',profileSchema);