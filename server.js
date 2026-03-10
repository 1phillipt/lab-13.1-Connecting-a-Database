import dotenv from "dotenv";
import {MongoClient} from 'mongodb';
import express from 'express';

//Load environment variables from the .env file.
dotenv.config();

//Create an Express app instance.
const app = express();

//Define a port (e.g., 3001).
const port = 3007;

//Use the MongoClient to connect to the database using the URI from your environment variables.

const uri = process.env.MONGO_URI;

//creating instance of mongo client
const client = new MongoClient(uri);

//Create a single GET route at / that, upon a successful database connection,
// sends back a JSON response: { message: "Successfully connected to the database!" }. 
//If the connection fails, it should send a 500 status code with a message: { message: "Failed to connect to the database." }.

app.get('/', async (req, res)=>{
    try{
        await client.connect();
        await client.db("admin").command({ping: 1})
    console.log("Connected successfully to database!");

    }catch(error)
    {
        console.log(' message: "Failed to connect to the database.')
    }finally{
 await client.close();
    }
})






















app.listen(port, ()=>{
    console.log(`server is listing to this port ${port}`);
})