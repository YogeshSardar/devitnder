const mongoose = require('mongoose');


const connectDB = async () => {
    await mongoose.connect("mongodb+srv://namsatedev:BtILvUwhyV92rKET@devtinder.pwbuqvs.mongodb.net/devTinder")
};


module.exports = connectDB;