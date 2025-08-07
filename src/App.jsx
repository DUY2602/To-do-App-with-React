import NewTodo from './components/todo/NewTodo'
import TodoList from './components/todo/TodoList'
import "../src/assets/style.css"

function App() {

  return (
    <>
      <div className='container'>
        <div style={{marginTop: 40}}>
          <h1>Todo List</h1>
          <div>
            <NewTodo />
          </div>
          <div>
            <TodoList />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
