import { useEffect, useState } from "react";

export const useKeyboard = () => {

  const [keys, setKeys] = useState({});

  useEffect(() => {

    const down = (e) => {
      setKeys((keys) => ({
        ...keys,
        [e.code]: true,
      }));
    };

    const up = (e) => {
      setKeys((keys) => ({
        ...keys,
        [e.code]: false,
      }));
    };

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };

  }, []);

  return keys;
};