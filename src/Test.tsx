
import { useState } from "react";
export default function Test() {
    const [count, setCount] = useState(0);
    function handleAdd() {
        setCount(count + 1);
    }
    function handleMinus() {
        setCount(count - 1);
    }
    function handleReset() {
        setCount(0);
    }
    return (
        <>
            <h2>
                this is the count {count}</h2>
            <button onClick={handleAdd}>ADD 1</button>
            <button onClick={handleMinus}>Minus 1</button>
            <button onClick={handleReset}>reset</button>

        </>
    );
}