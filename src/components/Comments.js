import axios from 'axios';
import React, { useEffect, useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/comments";

function Comments() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
        setComments(res.data.slice(0, 6));
      });
  }, []);

  const addPost = () => {
    if (!name || !email || !body) {
      alert("Fields should not be empty!!!");
      return;
    }

    axios.post(API_URL, {
      name,
      email,
      body,
      postId: 1
    }).then(res => {
      setComments([...comments, res.data]);
      setName("");
      setEmail("");
      setBody("");
      alert("Post added successfully!");
    });
  };

  return (
    <div>
      <h3>Comments List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>EMAIL</th>
            <th>BODY</th>
          </tr>
        </thead>

        <tbody>
          {comments.map(comment => (
            <tr key={comment.id}>
              <td>{comment.id}</td>
              <td>{comment.name}</td>
              <td>{comment.email}</td>
              <td>{comment.body}</td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
              <button className="btn btn-primary mt-2" onClick={addPost}>
                Add
              </button>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Comments;