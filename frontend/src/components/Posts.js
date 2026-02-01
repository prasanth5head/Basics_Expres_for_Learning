import axios from "axios";
import React, { useEffect, useState } from "react";
// Express API URL
const API_URL = 'http://localhost:5000/posts';
const Posts =() => {
    const [posts, setPosts] = useState([]);
    console.log(posts)

    //GET -from Posts   data.json through effect hook
    useEffect(() => {
        axios.get(API_URL)
            .then(response => {
                setPosts(response.data);
            })
    }, []);

    return (
        <div className="container mt-4">
            <h3>React JS + Express API + JSON - CRUD Operation</h3>
            <table className="table table-bordered mt-4">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Content</th>
                        <th>Author</th>
                        <th>date</th>
                    </tr>
                </thead>
            <tbody>
            {posts.map(post => (
                <tr key={post.id}>
                    <td>{post.title}</td>
                    <td>{post.content}</td>
                    <td>{post.author}</td>
                    <td>{post.date}</td>
                </tr>
            ))}
            </tbody>
            </table>
        </div>
    );
};
export default Posts;