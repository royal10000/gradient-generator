const ExpenseList = ({ product, onDelete, onCalc }) => {
  return (
    <>
    {/* {onCalc(product.price)} */}
      <li
        className="flex justify-between bg-gray-50 p-2 rounded"
        key={product.id}
      >
        <span>{product.product}</span>
        <span className="font-medium" >{product.price}</span>
        <button
          onClick={() => {
            onDelete(product.id);
          }}
          className="bg-red-400 py-0.5 px-2 rounded-sm hover:cursor-pointer"
        >
          delete
        </button>
      </li>
    </>
  );
};
export default ExpenseList;
