import { useState } from "react";

function Counter() {
    // useState => [ variable, setter-function ]
    const [counterValue, setCounterValue] = useState(2);

    const increment = () => {
        setCounterValue(counterValue + 1);
    };
    const reset = () => setCounterValue(0);

    return (
        <>
            Counter: {counterValue}<br/>
            <button onClick={increment}>increment</button>
            <button onClick={reset}>reset</button>
        </>
    );
}
export default Counter;