import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
const ColorGenerator = () => {
  const [num, setNum] = useState(Number(12));
  const [type, setType] = useState("linear");
  const [gradiant, setGradiant] = useState([]);

  function generateColor() {
    const rgb = 255 * 255 * 255;
    const random = Math.floor(Math.random() * rgb);
    const hexCode = random.toString(16);
    const colorHex = hexCode.padEnd(6, "0");
    return `#${colorHex}`;
  }
  function generateGradiant() {
    const colors = [];
    for (let i = 0; i < num; i++) {
      const color1 = generateColor();
      const color2 = generateColor();
      const degree = `${Math.floor(Math.random() * 360)}deg`;
      type === "linear"
        ? colors.push({
            gradiant: `linear-gradient(${degree},${color1},${color2})`,
            css: `background:'linear-gradient(${degree},${color1},${color2})'`,
          })
        : colors.push({
            gradiant: `radial-gradient(${color1},${color2})`,
            css: `background:'radial-gradient(${color1},${color2})'`,
          });
    }
    setGradiant(colors);
  }
  function copyColor(item) {
    toast.success(`gradient copied`, { position: "top-center" });
    navigator.clipboard.writeText(item);
  }

  useEffect(() => {
    generateGradiant();
  }, [num, type]);
  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="w-9/12 mx-auto">
          <div className="flex justify-between py-12">
            <h2 className="text-3xl font-bold">Gradient Generator </h2>
            <div className="flex gap-2">
              <input
                className="border bg-white border-slate-200 rounded-lg p-2 w-25"
                type="text"
                placeholder="12"
                onChange={(e) => {
                  const value = Number(e.target.value);
                  setNum(value > 0 ? value : 1);
                }}
                value={num}
              />
              <select
                name=""
                id=""
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="border bg-white border-slate-200 rounded-lg p-2 w-25"
              >
                <option value="linear">Linear</option>
                <option value="radial">Radial</option>
              </select>
              <button
                onClick={generateGradiant}
                className="border border-blue-400 rounded-md bg-blue-400 px-3 font-semibold text-0.5xl "
              >
                Generate
              </button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {gradiant.map((item, index) => (
              <div
                key={index}
                className="h-50  rounded-md  relative bg-red-400  "
                style={{ background: item.gradiant }}
              >
                <button
                  className="bg-black/50 hover:bg-black text-white rounded py-0.5 px-3 absolute bottom-1 right-1 text-[11px]"
                  onClick={() => copyColor(item.css)}
                >
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>    
    </>
  );
};

export default ColorGenerator;
