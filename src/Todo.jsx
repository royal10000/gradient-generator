import { useRef, useState } from "react";
import { toast } from "react-toastify";

const Todo = () => {
  const inputRef = useRef(null);
  const [todo, setTodo] = useState([]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const input = inputRef.current.value;
    if (input) {
      setTodo([...todo, { text: input, completed: false }]);
      inputRef.current.value = "";
      toast.success("data added");
    }
  };

  const handleToggle = (i) => {
    setTodo((prev) =>
      prev.map((item, index) =>
        index === i ? { ...item, checked: !item.checked } : item,
      ),
    );
    
  };
  const handleDelete = (id) => {
    setTodo(todo.filter((_, index) => index != id));
    toast.error(`${id+1} deleted successfully`);
  };
  return (
    <>
      <div className="p-10 bg-gray-100">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm flex gap-3"
        >
          <input
            type="text"
            ref={inputRef}
            placeholder="Enter something..."
            className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
        <div className="w-full max-w-4xl px-4">
          <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-2 border-b">#</th>
                <th className="text-left px-4 py-2 border-b">Task</th>
                <th className="text-center px-4 py-2 border-b">Completed</th>
                <th className="text-center px-4 py-2 border-b">Delete</th>
              </tr>
            </thead>

            <tbody>
              {todo &&
                todo.map((item, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{index + 1}</td>

                    <td
                      className={`px-4 py-2 ${item.checked ? "line-through" : ""}`}
                    >
                      {item.text}
                    </td>

                    <td className="px-4 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => handleToggle(index)}
                        readOnly
                        className="w-4 h-4"
                      />
                    </td>

                    <td className="px-4 py-2 text-center">
                      <button
                        className="text-white bg-red-500 py-0.5 px-2 rounded-sm hover:bg-red-700 font-medium hover:cursor-pointer"
                        onClick={() => {
                          handleDelete(index);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Todo;
