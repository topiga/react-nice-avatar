import React from "react";
import type { FacialHairStyle, MouthStyle } from "./types";

const styles = {
  stubble: "M119.15 229 Q154.68 257.99 176 242 Q198 231 218 237 Q247 222 264 234 Q279.42 238.06 292.21 200.6 L294.65 211 C304.87 257.42 276.05 303.67 229.62 314.79 C183.19 325.92 136.54 297.75 124.62 251.73Z",
  moustache: "M218 235 C202 229 195 245 178 249 Q191 259 219 243 Q244 253 259 238 C241 240 239 223 218 235Z",
  shortBeard: "M119 218 L133 219 Q142 255 174 244 Q199 230 218 238 Q245 221 264 233 Q284 232 287 191 C349 323 141 388 122 236Z",
  fullBeard: "M119 212 L135 214 Q151 246 175 241 Q199 227 218 236 Q242 220 265 231 Q280 230 286 188 C319 255 302 336 232 349 C155 363 126 282 119 212Z"
};

// Cut an opening for the current expression.
const openings = {
  smile: "M190 260 C190 245 243 238 249 251 C260 282 199 295 190 260Z",
  peace: "M180 252 C185 244 246 240 254 250 C257 282 182 291 180 252Z",
  laugh: "M176 250 C176 244 190 248 219 246 C247 244 261 231 263 241 C271 302 184 310 176 250Z"
};

export default function FacialHair({ style, color, mouth }: {
  style: FacialHairStyle, color: string, mouth: MouthStyle
}) {
  if (style === "none") return null;
  const opening = style === "moustache" ? "" : openings[mouth];
  return (
    <svg viewBox="87.5 40 225 360" width="100%" height="100%"
      style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={styles[style] + opening} fill={color} fillRule="evenodd" opacity={style === "stubble" ? 0.3 : 1} />
    </svg>
  );
}
