import React, { useReducer, useRef, useCallback } from 'react';

// useReducer: Lógica del reducer para el estado del contador
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    default:
      throw new Error();
  }
}

// Componente funcional con hooks avanzados
const Counter = () => {
  // useReducer para gestionar el estado del contador
  const [state, dispatch] = useReducer(reducer, initialState);

  // useRef para almacenar una referencia mutable sin causar re-render
  // Aquí, lo usaremos para llevar un registro del número de renders
  const renderCountRef = useRef(0);
  renderCountRef.current = renderCountRef.current + 1;

  // useCallback para memorizar la función y evitar su recreación innecesaria
  const increment = useCallback(() => {
    dispatch({ type: 'increment' });
  }, [dispatch]);

  // useCallback para memorizar la función de decremento
  const decrement = useCallback(() => {
    dispatch({ type: 'decrement' });
  }, [dispatch]);

  // useCallback para memorizar la función de reseteo
  const reset = useCallback(() => {
    dispatch({ type: 'reset' });
  }, [dispatch]);

  return (
    <div className="counter-container">
      <h2>Contador</h2>
      <p>Valor actual: {state.count}</p>
      <p>Este componente se ha renderizado: {renderCountRef.current} veces</p>
      <div>
        <button onClick={increment}>Incrementar</button>
        <button onClick={decrement}>Decrementar</button>
        <button onClick={reset}>Resetear</button>
      </div>
    </div>
  );
};

export default Counter;