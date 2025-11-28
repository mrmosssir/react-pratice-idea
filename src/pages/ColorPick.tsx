import { useState } from "react";
import "./ColorPick.css";

const ColorPick = () => {
  const [color, setColor] = useState<string>("#ffffff");

  return <div className="text-red-500"></div>;
};

export default ColorPick;
