import { useState } from "react";
import { toast } from "react-toastify";

const ExpenseForm = ({ onAddExpense }) => {
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product || !price) {
      return toast.error("product or title is missing");
    }
    const productDetail = {
      id: Date.now(),
      product: product,
      price: parseFloat(price),
    };
    onAddExpense(productDetail);
    setProduct("");
    setPrice("");
  };
  return (
    <>
      <div className="space-y-4">
        <form action="" onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Product Name"
            name="product"
            value={product}
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setProduct(e.target.value)}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => {
              setPrice(e.target.value);
              console.log(price);
            }}
            value={price}
          />

          <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
            Add Expense
          </button>
        </form>
      </div>
    </>
  );
};
export default ExpenseForm;
