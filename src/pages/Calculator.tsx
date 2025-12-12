import { useState } from "react";

const Calculator = () => {
  type FormulaRecord = {
    values: string[];
    priorityMethods: string[];
    secondaryMethods: string[];
  };

  type Method = "+" | "-" | "x" | "/" | "%";

  const [formula, setFormula] = useState<string>("");

  const handleUpdateFormula = (val: string) => {
    if (!Number(formula[formula.length - 1]) && val === "0") return;
    setFormula((prev) => prev + val);
  };

  const handleCalculate = (
    num1: number,
    num2: number,
    method: Method
  ): number => {
    switch (method) {
      case "+":
        return num1 + num2;
      case "-":
        return num1 - num2;
      case "x":
        return num1 * num2;
      case "/":
        return num1 / num2;
      default:
        throw new Error("Invalid method");
    }
  };

  const handleEqual = (): void => {
    const rpn: string[] = transferRPN();
    const stack: (string | number)[] = [];
    rpn.forEach((item: string) => {
      if (/[+\-x\/%]/.test(item)) {
        const next = Number(stack.pop());
        const prev = Number(stack.pop());
        const result = handleCalculate(prev, next, item as Method);
        stack.push(result);
      } else {
        stack.push(item);
      }
    });

    setFormula(String(stack[0]));
  };

  const transferRPN = (): string[] => {
    const formulaArr = formula.split(/([+-x/])/).filter((item) => !!item);
    const stack: string[] = [];
    const output: string[] = [];

    const methodPriority: Record<string, number> = {
      "+": 1,
      "-": 1,
      x: 2,
      "/": 2,
    };

    formulaArr.forEach((item) => {
      if (/[+\-x\/]/.test(item)) {
        while (
          stack.length &&
          methodPriority[stack[stack.length - 1]] >= methodPriority[item]
        ) {
          output.push(stack.pop() as string);
        }
        stack.push(item);
      } else {
        output.push(item);
      }
    });
    while (stack.length) {
      output.push(stack.pop() as string);
    }
    return output;
  };

  return (
    <div className="h-dvh w-full flex flex-col justify-center items-center">
      <div className="w-[360px] bg-[#292933] rounded-lg p-2">
        <input
          type="text"
          value={formula}
          className="block w-full bg-[#585c67] text-[#868f9b] text-xl rounded-md text-right px-2 py-6"
          disabled
        />
        <div className="flex gap-x-4 mt-4">
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => setFormula("")}
          >
            AC
          </button>
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("/")}
          >
            /
          </button>
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("x")}
          >
            x
          </button>
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => setFormula((prev) => prev.slice(0, -1))}
          >
            Del
          </button>
        </div>
        <div className="flex gap-x-4 mt-4">
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("7")}
          >
            7
          </button>
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("8")}
          >
            8
          </button>
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("9")}
          >
            9
          </button>
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("-")}
          >
            -
          </button>
        </div>
        <div className="flex gap-x-4 mt-4">
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("4")}
          >
            4
          </button>
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("5")}
          >
            5
          </button>
          <button
            className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("6")}
          >
            6
          </button>
          <button
            className="bg-[#585c67] aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
            onClick={() => handleUpdateFormula("+")}
          >
            +
          </button>
        </div>
        <div className="w-full flex items-stretch gap-x-4 mt-4">
          <div className="flex flex-col gap-4 flex-[0.78]">
            <div className="flex gap-x-4">
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula("1")}
              >
                1
              </button>
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula("2")}
              >
                2
              </button>
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula("3")}
              >
                3
              </button>
            </div>
            <div className="flex gap-x-4">
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula("%")}
              >
                %
              </button>
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula("0")}
              >
                0
              </button>
              <button
                className="aspect-square flex-1 rounded-full text-white text-2xl cursor-pointer"
                onClick={() => handleUpdateFormula(".")}
              >
                .
              </button>
            </div>
          </div>
          <button
            className="bg-[#585c67] w-3 rounded-full text-white text-2xl flex-[0.22] cursor-pointer"
            onClick={() => handleEqual()}
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
