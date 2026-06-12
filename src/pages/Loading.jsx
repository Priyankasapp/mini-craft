import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logo } from "../assets/images";
import "./Loading.css";

const Loading = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            navigate("/game");
          }, 500);

          return 100;
        }

        return prev + 5;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="loading-page">
      <img
        src={logo}
        alt="Minecraft"
        className="loading-logo"
      />

      <h2>Loading World...</h2>

      <div className="loading-bar">
        <div
          className="loading-fill"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <p>{progress}%</p>
    </div>
  );
};

export default Loading;