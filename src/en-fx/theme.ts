// Design tokens for the English archival channel ("Sold to the Crowd").
// Change here, not inside components.
import {Easing} from "remotion";

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const C = {
  ink: "#16120d",
  inkDeep: "#0e0b08",
  inkDark: "#15120e",
  inkDossier: "#17130e",
  desk: "#2a231a",
  deskDark: "#1d1812",
  paper: "#efe6d2",
  paperCard: "#f3ead6",
  paperFrame: "#f4ecd9",
  paperChart: "#f5edda",
  paperDim: "#d9cdb2",
  red: "#c23b2e",
  redOnDark: "#ff6857",
  highlighter: "rgba(255, 214, 10, 0.55)",
  muted: "#8c7b5c",
  green: "#9fb58a",
  water: "#2f4a5a",
  barCool: "#8da3b0",
};

export const FONT = {
  serif: "Georgia, 'Times New Roman', serif",
  sans: "Helvetica, Arial, sans-serif",
};

// Main ease: fast start, long soft landing. Use for every camera move.
export const EASE = Easing.bezier(0.33, 0, 0.2, 1);
// Entrance ease for objects that "land" on the desk.
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const sec = (s: number) => Math.round(s * FPS);
