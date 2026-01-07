import axios from 'axios';
import React, { useEffect, useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get(API_URL)
      .then(res => {
      setPosts(res.data.slice(0, 5));
      });
  }, []);

  // ADD POST
  const addPost = () => {
    if (!title || !body) {
      alert("Fields should not be empty!");
      return;
    }

    axios.post(API_URL, {
      title,
      body,
      userId: 1
    }).then(res => {
      setPosts([...posts, res.data]);
      setTitle("");
      setBody("");
    });
  };

  // START EDIT
  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  };

  // UPDATE POST
  const updatePost = () => {
  axios.patch(`${API_URL}/${editId}`,{
    title,
    body,
    userId:1
  })
  .then(()=>{
    setPosts(
      posts.map(p=>
        p.id===editId?{...p,title,body}:p
    ));
    alert("Post Updated Successfully!")
  });
};

  // CANCEL EDIT
  const cancelEdit = () => {
    setEditId(null);
    setTitle("");
    setBody("");
  };

  // DELETE POST
  const deletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  return (
    <div>
      <h3>Post List</h3>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>TITLE</th>
            <th>BODY</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => startEdit(post)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deletePost(post.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td></td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </td>
            <td>
              <input
                className="form-control"
                placeholder="Enter Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
              />
            </td>
            <td>
              {editId ? (
                <>
                  <button className="btn btn-success btn-sm me-2" onClick={updatePost}>
                    Update
                  </button>
                  <button className="btn btn-warning btn-sm" onClick={cancelEdit}>
                    Cancel
                  </button>
                </>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={addPost}>
                  Add
                </button>
              )}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Posts;