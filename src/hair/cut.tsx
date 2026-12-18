import React from "react";
import chroma from "chroma-js";
import type { HairStyle } from "../types";

type Cut = { back: string, front: string };
const cuts: Partial<Record<HairStyle, Cut>> = {
  curly: {
    back: "M175 48 C122 39 85 81 83 120 C82 144 42 152 62 181 C79 205 23 212 47 246 C63 268 19 280 44 311 Q56 339 116 327 L270 345 Q352 334 351 289 C382 259 322 247 344 217 C366 187 311 179 320 157 C321 129 294 123 287 98 C275 53 219 26 175 48Z",
    front: "M107 208 C69 168 84 106 108 83 Q152 38 183 55 Q246 31 280 100 L302 181 L289 200 C281 177 245 159 250 136 C250 104 212 92 186 88 C168 96 138 110 137 140 C136 167 105 170 117 198Z"
  },
  afro: {
    back: "M69 176V229H119V176Z",
    front: "M99 201 Q118 188 132 200 L134 167 Q161 160 174 134 Q223 147 262 113 L279 156 L294 219 Q326 214 328 189 Q360 178 347 146 Q364 116 338 96 Q339 61 306 58 Q293 24 261 33 Q234 4 204 21 Q175 2 147 25 Q118 20 100 50 Q67 46 58 86 Q16 95 31 130 Q7 159 32 186 Q21 220 54 234 Q64 260 100 252 L106 246 Q86 226 99 201Z"
  },
  wavy: {
    back: "M93 111 C75 164 30 157 55 215 C79 266 42 277 42 277 Q69 303 99 283 Q86 307 64 310 Q95 340 159 308 L262 300 Q309 320 343 283 Q317 285 316 262 Q351 263 357 236 C298 236 343 171 281 107 L198 69ZM230 91 L250 220 L305 220 L280 112Z",
    front: "M96 204 C59 196 95 160 78 141 C52 109 98 50 147 56 C207 17 268 53 280 97 Q291 123 310 124 Q291 143 257 121 Q230 113 213 99 C199 135 151 158 116 151 Q137 166 130 199 Q110 189 96 204Z"
  },
  bun: {
    back: "M117 103 C82 106 64 69 84 47 C106 20 151 19 161 55 C170 84 145 100 117 103Z",
    front: "M98 202 C49 104 128 47 183 49 Q254 44 278 122 Q214 121 179 91 Q168 135 119 165 L130 198 Q110 190 98 202Z"
  },
};
const ends = "M107 179 C111 197 162 198 139 232 C119 261 163 272 134 303 C112 327 164 341 137 366 Q125 381 106 370 Q122 368 118 355 C95 378 62 349 72 325 C33 313 65 277 72 256Z M286 169 C312 185 338 225 321 262 C355 280 328 310 337 327 Q329 361 300 349 C293 372 257 381 247 354 Q262 367 267 345 C240 326 278 304 273 286 Q310 240 286 169Z M253 132 C258 158 288 160 273 186 Q257 209 281 216 C269 206 277 197 284 188 Q303 163 253 132Z";
const strands = "M184 81 Q182 63 174 54 M109 119 C113 151 57 153 86 188 C109 216 43 225 74 258 M109 202 C148 231 75 242 107 272 C139 302 76 312 107 338 Q118 349 105 354 M63 276 Q48 301 72 315 M253 88 C257 124 308 123 295 165 M306 199 C344 228 273 241 309 268 C343 294 293 306 313 322 M287 273 C319 300 254 310 286 336 Q297 346 283 355";

// Align the 400-unit drawing with the face. The curl ends overlap the shirt.
export default function Cut({ style, color, back }: { style: HairStyle, color: string, back?: boolean }) {
  const cut = cuts[style];
  if (!cut) return null;
  const layer = (d: string, accent?: string) => (
    <svg viewBox="87.5 40 225 360" width="100%" height="100%"
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: accent ? 1 : undefined }}
      fill={color} stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
      {accent && <path d={strands} fill="none" stroke={accent} strokeWidth={3.5} />}
    </svg>
  );
  if (back) return layer(cut.back);
  if (style !== "curly") return layer(cut.front);
  const base = chroma.valid(color) && chroma(color);
  const accent = base ? base.brighten(base.rgb()[0] > 160 ? -1 : 1).hex() : "currentColor";
  return <>{layer(cut.front)}{layer(ends, accent)}</>;
}
