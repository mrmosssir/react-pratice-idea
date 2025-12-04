import { Routes, Route } from "react-router-dom";
import "./App.css";

import ColorPick from "@/pages/ColorPick";
import Calculator from "@/pages/Calculator";

const App = () => {
  return (
    <Routes>
      <Route path="/color-pick" element={<ColorPick />} />
      <Route path="/calculator" element={<Calculator />} />
    </Routes>
  );
};

export default App;
