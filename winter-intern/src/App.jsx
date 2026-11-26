import React from "react";
import Students from "./components/Students";

const App = () => {
  const name = "Shuruthi";

  return (
    <>
      <div className="bg-blue-500 text-white p-4">App</div>
      <h1>Welcome {name}</h1>
      <Students name="user" age={19} />
    </>
  );
};

export default App;