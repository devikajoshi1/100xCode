import { useEffect, useState } from "react"

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("http://sum-server.100xdevs.com/todos")
      .then(async (res) => {
        const json = await res.json();
        setTodos(json.todos);
      })
  }, [])

  return (
    <div>
      {todos.map(({title, description}) => <Todo title={title} description={description} />)}
    </div>
  )
}

function Todo({title, description}) {
  return <div>
    <h2>
      {title}
    </h2>
    <h5>
      {description}
    </h5>
  </div>
}


// function App() {

//   return (
//     <div style={{display: "flex"}}>
//       <Card>
//         hi there
//       </Card>
//       <Card>
//         <div>
//           hello from the 2nd card
//         </div>
//       </Card>
//     </div>
//   )
// }

// function Card({children}) {
//   return <div style={{
//     border: "1px solid black",
//     padding: 10,
//     margin: 10
//   }}>
//     {children}
//   </div>
// }




// import { useState } from "react"

// let counter = 4;

// function App() {
//   const [todos, setTodos] = useState([{
//     id: 1,
//     title: "Go to gym",
//     description: "Need to hit the gym from 7-9PM"
//   }, {
//     id: 2,
//     title: "Go to Class",
//     description: "Need to go to the class from 4-7 PM"
//   }, {
//     id: 3,
//     title: "Eat foor",
//     description: "Need to eat food from 2-4 PM"
//   }])
//   function addTodo() {
//      setTodos([...todos, {
//       id: counter++,
//       title: Math.random(),
//       description: Math.random()
//      }])
//   }
//   return (

//     <div>
//       <button onClick={addTodo}>Add a todo</button>
//       {todos.map(todo => <Todo key={todo.id} title={todo.title} description={todo.description} />)}
//     </div>
//   )
// }

// function Todo({title, description}) {
//   return <div>
//     <h1>
//       {title}
//     </h1>
//     <h4>
//       {description}
//     </h4>
//   </div>
// }

export default App



// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [firstTitle, setFirstTitle] = useState("my name is devika")
//   function changeTitle(){
//     setFirstTitle("My name is " + Math.random())
//   }
//   return (
//     <>
//       <button onClick={changeTitle}>Change Title</button>
//         <Header title={firstTitle}/>
//         <Header title="my name is ronit"/> 
//     </>
//   )
// }
// function Header({title}) {
//   return <h1>{title}</h1>
// }

// export default App
