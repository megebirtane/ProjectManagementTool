import { AppLayout } from './components/Layout/AppLayout';
import { Board } from './components/KanbanBoard/Board';
import { TodoList } from './components/TodoList/TodoList';
import { Notes } from './components/Notes/Notes';

function App() {
  return (
    <AppLayout
      kanban={<Board />}
      todoList={<TodoList />}
      notes={<Notes />}
    />
  );
}

export default App;
