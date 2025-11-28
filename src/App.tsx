import { Routes, Route } from "react-router-dom";
import "./App.css";

import ColorPick from "@/pages/ColorPick";

const App = () => {
  return (
    <Routes>
      <Route path="/color-pick" element={<ColorPick />} />
    </Routes>
  );
};

export default App;
