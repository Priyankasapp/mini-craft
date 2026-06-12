
// import { Canvas } from "@react-three/fiber";
// import { Sky, OrbitControls } from "@react-three/drei";
// import { Physics } from "@react-three/cannon";
// import {Blocks} from "./components/Blocks"
// import { Ground } from "./components/Ground";
// import Player from "./components/Player";
// import Environment from "./components/Environment";

// import MainMenu from "./pages/MainMenu";

// import "./App.css";
// const App = () => {

//   return (
//     <div className="app">
//       {/* UI Layer  */}
//       <div className="ui-layer">
//         <MainMenu/>
//       </div>


//       {/* 3d World  */}
//          <Canvas
//       shadows
//       camera={{
//         position: [10, 10, 10],
//         fov: 60,
//       }}
//     >

//       {/* SKY */}
//       <Sky sunPosition={[100, 100, 20]} />

//       {/* LIGHTS */}
//       <ambientLight intensity={0.5} />

//       <directionalLight
//         castShadow
//         position={[10, 20, 10]}
//         intensity={1}
//       />

//       {/* PHYSICS WORLD */}
//       <Physics>
        
//         <Ground />
//         <Environment />
//         <Player/>
//         <Blocks/>
//       </Physics>

//       {/* CAMERA CONTROL */}
//       <OrbitControls />
      
//     </Canvas>
//     </div>

//   );
// };

// export default App;



import { Route, Routes} from 'react-router-dom';
import MainMenu from './pages/MainMenu';
import Game from './pages/Game';
import Loading from './pages/Loading';

const App = () => {
  return (
   <Routes>
    <Route path='/' element = {<MainMenu/>}/>
    <Route path='/game' element={<Game/>}/>
    <Route path='/loading' element={<Loading/>}/>
   </Routes>
  )
}

export default App
