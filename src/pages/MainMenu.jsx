import { useNavigate } from "react-router-dom";
import "./MainMenu.css";

import logo from "../assets/minecraft-logo.png";
import background from "../assets/background.jpg";
import player from "../assets/player.png";

const MainMenu = () => {
  const navigate = useNavigate();

  return (
    <div
      className="menu-page"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <img
        src={logo}
        alt="Minecraft"
        className="logo"
      />

      <div className="menu-buttons">
        <button onClick={() => navigate("/loading")}>
          Play
        </button>

        {/* <button>
          Settings
        </button> */}

        {/* <button className="realms-btn">
          Realms
        </button> */}

        {/* <button>
          Marketplace
        </button> */}
      </div>

      <div className="player-section">
        <img
          src={player}
          alt="Player"
          className="player-image"
        />

        <button className="dress-btn">
          Dressing Room
        </button>
      </div>

      <div className="footer">
        Minecraft Clone v1.0
      </div>
    </div>
  );
};

export default MainMenu;