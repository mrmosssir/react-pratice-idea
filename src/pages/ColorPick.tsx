import { use, useState } from "react";
import "./ColorPick.css";

// init red 255
// 0 ~ 510 R ~ G
// 510 ~ 1020 G ~ B
// 1020 ~ 1530 B ~ R

// R-increase: (i > 1020 && R <= 255) => R++
// R-decrease: (i <= 510 && G === 255 && R >= 0) => R--
// G-increase: (i <= 510 && G <= 255) => G++
// G-decrease: (i > 510 && i <= 1020 && B === 255 && G >= 0) => G--
// B-increase: (i > 510 && i <= 1020 && B <= 255) => B++
// B-decrease: (i > 1020 && R === 255 && B >= 0) => B--

const increaseRGB = (index: number, color?: number[]) => {
  if (!color || !index) return [255, 0, 0];

  let [r, g, b] = color;

  if (index <= 510) {
    if (g < 255) g += 1;
    else if (g === 255 && r >= 0) r -= 1;
  }

  if (index > 510 && index <= 1020) {
    if (b < 255) b += 1;
    else if (b === 255 && g >= 0) g -= 1;
  }

  if (index > 1020) {
    if (r < 255) r += 1;
    else if (r === 255 && b >= 0) b -= 1;
  }
  return [r, g, b];
};

const ColorPick = () => {
  const [color, setColor] = useState<number[]>([26, 26, 26]);

  const [colorList] = useState(() => {
    const result: number[][] = [];

    for (let i = 0; i < 1530; i++) {
      result.push(increaseRGB(i, result[i - 1] || null));
    }
    return result;
  });

  return (
    <div
      className="h-dvh w-full flex flex-col justify-center items-center"
      style={{ backgroundColor: `rgb(${color[0]}, ${color[1]}, ${color[2]})` }}
    >
      <div className="flex items-center rounded overflow-hidden border">
        {colorList.map((color, index) => (
          <div
            key={index}
            onClick={() => setColor(color)}
            className="w-[0.3px] h-15 cursor-pointer"
            style={{
              backgroundColor: `rgb(${color[0]}, ${color[1]}, ${color[2]})`,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ColorPick;
