import React from "react";
import Accordion from "./pages/accordion/Accordion";
import { accordionData } from "./pages/accordion/types/dummy";

const App = () => {
  return (
    <div>
      <Accordion data={accordionData} />
    </div>
  );
};

export default App;