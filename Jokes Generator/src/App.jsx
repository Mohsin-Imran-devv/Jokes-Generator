import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import Heading from "./Components/Heading";
import Button from "./Components/Button";
import Jokes from "./Components/Jokes";
import jokes from "./Components/RandomJoke";
import { useEffect, useState } from "react";

function App() {
  const [statejoke, setStateJoke] = useState([jokes[0]]);
  const [idx, setIdx] = useState(1);
  function handleClick() {
    if (idx < jokes.length) {
      setStateJoke([...statejoke, jokes[idx]]);
      setIdx(idx + 1);
    }
  }
  return (
    <>
      <div className="main">
        <Heading></Heading>
        <Button handleClick={handleClick}></Button>
        <Jokes statejoke={statejoke}></Jokes>
      </div>
    </>
  );
}

export default App;
