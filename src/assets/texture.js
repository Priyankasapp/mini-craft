import { TextureLoader, NearestFilter } from "three";

import {
  dirtImg,
  glassImg,
  grassImg,
} from "../assets/images";

const dirtTexture = new TextureLoader().load(dirtImg);

const glassTexture = new TextureLoader().load(glassImg);

const groundTexture = new TextureLoader().load(grassImg);

/* PIXELATED LOOK */
dirtTexture.magFilter = NearestFilter;
glassTexture.magFilter = NearestFilter;
groundTexture.magFilter = NearestFilter;

export {
  dirtTexture,
  glassTexture,
  groundTexture,
};  