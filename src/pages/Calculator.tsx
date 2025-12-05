import { useState } from "react";

const Calculator = () => {
  const [formula, setFormula] = useState<string>("");
  const [currentValue, setCurrentValue] = useState<string>("");
  const [breakEnble, setBreakEnable] = useState<boolean>(false);

  const test = (val: string) => {
    console.log(val, "test");
  };

  return (
    <div className="h-dvh w-full flex flex-col justify-center items-center">
      <div className="w-[360px] bg-[#292933] rounded-lg p-2">
        <input
          type="number"
          value={currentValue}
          className="block w-full bg-[#585c67] text-[#868f9b] text-xl rounded-md text-right px-2 py-6"
          onChange={(e) => setCurrentValue(e.target.value)}
        />
        <div className="flex gap-x-4 mt-4">
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            C
          </button>
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            +
          </button>
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            X
          </button>
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            =
          </button>
        </div>
        <div className="flex gap-x-4 mt-4">
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            7
          </button>
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            8
          </button>
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            9
          </button>
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            -
          </button>
        </div>
        <div className="flex gap-x-4 mt-4">
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            4
          </button>
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            5
          </button>
          <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            6
          </button>
          <button className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
            +
          </button>
        </div>
        <div className="w-full flex items-stretch gap-x-4 mt-4">
          <div className="flex flex-col gap-4 flex-[0.78]">
            <div className="flex gap-x-4">
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                1
              </button>
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                2
              </button>
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                3
              </button>
            </div>
            <div className="flex gap-x-4">
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                %
              </button>
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                0
              </button>
              <button className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer">
                .
              </button>
            </div>
          </div>
          <button className="bg-[#585c67] w-3 rounded-full text-white text-2xl flex-[0.22] cursor-pointer">
            =
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
