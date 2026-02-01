//import express module
const express = require('express');
//import file system
const fs = require('fs');
//import cors module    
const cors = require('cors');

//create an express application
const app = express();
//use cors middleware
app.use(cors());
//middleware to parse JSON bodies
app.use(express.json());

//function to read data from a JSON file
const readData = () => {
    const data = fs.readFileSync('data.json', 'utf-8');
    return JSON.parse(data);
};

//function to write data to a JSON file
const writeData = (data) => {
    fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
};

//GET METHOD -To read all the post in data.json
app.get('/posts', (req, res) => {
    const data = readData();
    res.json(data);
});

//POST METHOD -To add a new post 
// to handle post request
app.post('/posts', (req, res) => {
    //Read the existing data
    const data = readData();
    //Create a new post object
    const newPost = {
        //generate a unique id using current timestamp
        id: Date.now(),
        //Get title and content from request body
        title: req.body.title,
        content: req.body.content
    };
    //Add the new post into post array
    data.posts.push(newPost);
    //save the updated data back to data.json
    writeData(data);
    //send response back to client
    res.status(201).json(newPost);
});

//put method - To update an existing post
app.put('/posts/:id', (req, res) => {
    //Read the existing data
    const data = readData();
    //Get the post id from url and convert it to integer
    const postId = parseInt(req.params.id);
    //Update the post with matching id
    data.posts = data.posts.map(post => {
        post.id === postId ? { ...post, title: req.body.title, content: req.body.content } : post;
    });
    //save the updated data back to data.json
    writeData(data);
    res.json({ message: 'Post updated successfully' });
});



//define a port
app.listen(5000,()=>{
   console.log("sever running at 5000 port")
})