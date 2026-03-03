const mongoose = require('mongoose')


async function connectDB() {
    await mongoose.connect("mongodb+srv://CompleteBackend:l6Y4p8FuAiT2VBZ7@completebacked.pqnmcss.mongodb.net/Project-1");
    console.log('connected to Database');
    
}
module.exports = connectDB