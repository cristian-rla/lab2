import {useState} from 'react';

// setState es asíncrono: cuando llamas setCounter(counter + 1), React no cambia counter en ese mismo instante; en su lugar, agenda un nuevo render con el valor actualizado.
// Si haces varias llamadas seguidas a setCounter(counter + 1), todas ellas usan el mismo valor de counter que estaba en el cierre, y terminas sumando siempre sobre el mismo número.

export const useCounter = (initialValue = 0) => {
    const [counter, setCounter] = useState(initialValue);

    const increment =  (value = 1) => {
        setCounter(c => c + value);
    };

    const decrement = (value = 1) => {
        setCounter(c => c > 1 ? c - value : 1);
    };

    const reset = () => {
        setCounter(initialValue);
    }

    return {
        counter,
        increment, 
        decrement,
        reset
    }
}