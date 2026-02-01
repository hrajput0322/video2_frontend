import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css'

function App() {
  const [list, setList] = useState([]);
  const baseURL = import.meta.env.VITE_BACKEND_BASE_URL;
  useEffect(() => {
    axios.get(`${baseURL}/api/list`)
    .then((res) => {
      setList(res.data);
    })
    .catch((err) => {
      console.log('====================================');
      console.log(err);
      console.log('====================================');
    })
  });

  return (
    <>
    <h1>Hello World</h1>
    <p>Students: {list.length}</p>
    {list.map((student) => {
      return <div key={student.id}>
        <h2>{student.name}</h2>
        <p>{student.age}</p>
      </div>
    })}
   </>
  )
}

export default App
