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
      </div>
    </div>
  );
};

export default Calculator;
