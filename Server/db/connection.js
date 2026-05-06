const mongoose = require('mongoose');

const connectMogo = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Successfully connected to MongoDB");
    }catch(error){
        console.log(error);
    }
}

module.exports = connectMogo;
