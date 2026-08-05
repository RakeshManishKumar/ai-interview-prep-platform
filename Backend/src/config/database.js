const mongoose = require('mongoose');

// function to connect the express server to mongoDB 

async function connectToDB()
{
    try
    {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Database connected');
    }
    catch(err)
    {
        console.log("failed to connect to database");
        // console.log(err);
    }

}
module.exports = connectToDB;
