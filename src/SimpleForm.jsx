import { useState } from "react";

const SimpleForm = () => {
  //   const [username, setUserName] = useState("");
  //   const [email, setEmail] = useState("");

  //   const HandleSubmit = (e) => {
  //     e.preventDefault();
  //     setUserName("");
  //     setEmail("");
  //   };
  const [formData, setFormData] = useState({ username: "", email: "" });
  const HandleSubmit = (e) => {
    e.preventDefault();
    console.log(formData.email, formData.username);
    setFormData({ username: "", email: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form
          onSubmit={HandleSubmit}
          className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-6"
        >
          <h2 className="text-2xl font-bold text-center">User Form</h2>

          <div>
            <label className="block text-sm font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              //   onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              //   onChange={(e) => setEmail(e.target.value)}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>

      {formData.email && <h1>{formData.username}</h1>}
    </>
  );
};

export default SimpleForm;
