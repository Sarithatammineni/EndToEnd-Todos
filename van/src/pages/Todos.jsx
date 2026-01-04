import Navbar from "../components/layout/navbar";
import Sidebar from "../components/layout/Sidebar";
import TodoList from "../components/todos/TodoList";
import Footer from "../components/layout/Footer";

export default function Todos() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <TodoList />
      </div>
      <Footer />
    </div>
  );
}
