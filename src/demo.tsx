"use client";
import { useState, useEffect, useId } from "react";
import { Pause, Play } from "lucide-react";
import "./demo.css";
type Action =
  | "whisk"
  | "stir"
  | "flip"
  | "pour"
  | "serve"
  | "boil"
  | "grind"
  | "lift"
  | "fry"
  | "pick"
  | "cut"
  | "shape"
  | "drop"
  | "fold";
type Food =
  | "egg"
  | "dadar"
  | "sunny"
  | "greens"
  | "noodle"
  | "garlic"
  | "scramble"
  | "chicken"
  | "spice"
  | "chili"
  | "stem"
  | "rice"
  | "tempe"
  | "sauce"
  | "batter"
  | "veggies"
  | "bakwan"
  | "tomato"
  | "sambal"
  | "corn"
  | "spinach"
  | "potato"
  | "mash"
  | "cake";
const scenes: Record<string, [Action, Food]> = {
  "Kocok telur": ["whisk", "egg"],
  "Tumis sayuran": ["stir", "greens"],
  "Tuang telur": ["pour", "egg"],
  "Balik dadar": ["flip", "dadar"],
  Sajikan: ["serve", "dadar"],
  "Rebus mie": ["boil", "noodle"],
  "Tumis bawang": ["stir", "garlic"],
  "Orak-arik telur": ["stir", "scramble"],
  "Aduk mie": ["stir", "noodle"],
  "Haluskan bumbu": ["grind", "spice"],
  "Ungkep ayam": ["boil", "chicken"],
  Tiriskan: ["lift", "chicken"],
  "Goreng ayam": ["fry", "chicken"],
  "Petik kangkung": ["pick", "greens"],
  "Tumis bumbu": ["stir", "chili"],
  "Masak batang": ["stir", "stem"],
  "Tambahkan daun": ["drop", "greens"],
  "Ceplok telur": ["fry", "sunny"],
  "Goreng nasi": ["stir", "rice"],
  "Tata di piring": ["serve", "rice"],
  "Goreng tempe": ["fry", "tempe"],
  "Buat saus": ["stir", "sauce"],
  "Balut tempe": ["stir", "tempe"],
  "Buat adonan": ["whisk", "batter"],
  "Campur sayur": ["fold", "veggies"],
  "Goreng bakwan": ["fry", "bakwan"],
  "Potong bahan": ["cut", "tomato"],
  "Tumis hingga lunak": ["stir", "tomato"],
  "Ulek sambal": ["grind", "sambal"],
  "Siapkan bayam": ["pick", "spinach"],
  "Rebus jagung": ["boil", "corn"],
  "Masak bayam": ["drop", "spinach"],
  "Goreng kentang": ["fry", "potato"],
  Lumatkan: ["grind", "mash"],
  "Bentuk perkedel": ["shape", "cake"],
  "Goreng hingga matang": ["fry", "cake"],
};
function scatter(n: number, r: number) {
  return Array.from({ length: n }, (_, i) => {
    const t = i * 2.4,
      d = Math.sqrt((i + 0.4) / n) * r;
    return (
      "translate(" +
      Math.round(Math.cos(t) * d) +
      " " +
      Math.round(Math.sin(t) * d) +
      ") rotate(" +
      Math.round(t * 57) +
      ")"
    );
  });
}
function Sunny() {
  return (
    <>
      <path
        d="M-34 7Q-43-24-18-28T17-27Q42-27 35-2T14 32Q-5 38-18 29T-34 7"
        fill="#fffcdf"
        stroke="#df9f51"
        strokeWidth="3"
      />
      <circle r="18" fill="#e47705" />
      <circle cy="-2" r="16" fill="#ffb113" />
      <path
        d="M-12-5Q-8-14 0-13"
        fill="none"
        stroke="#ffea8c"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  );
}
const palette: Partial<Record<Food, string[]>> = {
  greens: ["#357f36", "#7db345", "#195829", "#aed55a"],
  spinach: ["#23642f", "#4d913f", "#82b14f"],
  stem: ["#98bd55", "#559b44", "#c8d77b"],
  garlic: ["#ffedb1", "#d9a459"],
  chili: ["#db3920", "#fa5230", "#ffe4a6"],
  scramble: ["#ffd641", "#ffeb8f", "#efa62e"],
  spice: ["#df8000", "#ffc235", "#ef9b11"],
  rice: ["#f1c984", "#b56323", "#ffe1a4", "#db9343"],
  tempe: ["#b85815", "#e09939", "#a34210"],
  veggies: ["#fc922d", "#5c993c", "#eee2ac"],
  tomato: ["#cc2216", "#ff5235", "#f8a379"],
  sambal: ["#b32514", "#ed421e", "#ff7b26"],
  corn: ["#ffb400", "#ffe149"],
  potato: ["#e3a43c", "#ffda71"],
  mash: ["#eebc60", "#ffe38a", "#df9734"],
};
function Contents({ food, action }: { food: Food; action: Action }) {
  if (food === "sunny") return <Sunny />;
  if (food === "noodle")
    return (
      <>
        {scatter(19, 36).map((t, i) => (
          <path
            key={i}
            transform={t}
            d="M-18 3q4-16 14-6t14-3t7 9q-6 12-15 4t-16 2"
            stroke={i % 2 ? "#ffda70" : "#d89028"}
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        ))}
      </>
    );
  if (["chicken", "bakwan", "cake"].includes(food))
    return (
      <>
        {scatter(action === "shape" ? 1 : 3, 34).map((v, i) => (
          <g key={v} transform={action === "shape" ? "scale(1.5)" : v}>
            {food === "chicken" ? (
              <>
                <path d="M8-3L28-5Q34-10 35-3T29 4L6 4" fill="#f5d59b" />
                <path
                  d="M-24 3Q-24-21-3-18Q26-9 11 8T-24 3"
                  fill={action === "fry" ? "#b65317" : "#ec9c22"}
                  stroke="#8a401b"
                  strokeWidth="2"
                />
                <path
                  d="M-18 1Q-17-14-3-12"
                  fill="none"
                  stroke="#ffcc62"
                  strokeWidth="4"
                />
              </>
            ) : (
              <>
                <circle
                  r="20"
                  fill={action === "shape" ? "#e6bb73" : "#d88024"}
                  stroke="#9b4513"
                  strokeWidth="2"
                />
                {scatter(18, food === "bakwan" ? 20 : 15).map((t, j) => (
                  <rect
                    key={t}
                    transform={t}
                    x="-5"
                    width={food === "bakwan" ? 12 : 6}
                    height="4"
                    rx="2"
                    fill={
                      ["#ffbc3d", "#875217", "#ffde81", "#ffe0a4", "#72902f"][
                        j % 5
                      ]
                    }
                  />
                ))}
              </>
            )}
          </g>
        ))}
      </>
    );
  if (["egg", "dadar", "batter", "sauce"].includes(food))
    return (
      <>
        <circle
          r={food === "dadar" ? 55 : 49}
          fill={
            food === "sauce"
              ? "#652414"
              : food === "batter"
                ? "#f1d8a7"
                : food === "egg"
                  ? "#ffbc18"
                  : "#f8ab26"
          }
          stroke={food === "dadar" ? "#bd611a" : "#ffd46e"}
          strokeWidth="3"
        />
        {food === "dadar"
          ? scatter(45, 48).map((t, i) => (
              <rect
                key={t}
                transform={t}
                width="10"
                height="5"
                rx="2"
                fill={["#54822f", "#d57819", "#ffe17c", "#356425"][i % 4]}
              />
            ))
          : scatter(6, 32).map((t, i) => (
              <path
                key={i}
                transform={t}
                d="M0-19Q12 0 0 19"
                stroke="#fff4b9"
                strokeOpacity=".6"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            ))}
      </>
    );
  const colors = palette[food] || ["#ffd451"];
  const size: Partial<Record<Food, number[]>> = {
    rice: [8, 4],
    greens: [27, 12],
    spinach: [27, 16],
    tomato: [17, 12],
    tempe: [23, 9],
    stem: [23, 4],
    potato: [20, 14],
    veggies: [19, 4],
    corn: [8, 7],
  };
  const [w, h] = size[food] || [12, 8];
  return (
    <>
      {["sambal", "spice", "mash", "rice"].includes(food) && (
        <circle r="44" fill={colors[0]} />
      )}
      {scatter(
        food === "rice" ? 135 : food === "tempe" || food === "potato" ? 13 : 38,
        44,
      ).map((t, i) => (
        <g key={t} transform={t}>
          <rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            rx={food === "tempe" ? 2 : h / 2}
            fill={colors[i % colors.length]}
            stroke="#56230938"
          />
          {w > 15 && (
            <path
              d="M-6 0H6"
              stroke="#fff7ac"
              strokeOpacity=".55"
              strokeWidth="1.6"
            />
          )}
        </g>
      ))}
    </>
  );
}
function Tool({ action }: { action: Action }) {
  if (action === "whisk")
    return (
      <g className="whisk">
        <g transform="rotate(36)">
          <rect x="-7" y="-108" width="14" height="78" rx="6" fill="#97391e" />
          {[18, 10, 3].map((w) => (
            <ellipse
              key={w}
              cy="-6"
              rx={w}
              ry="29"
              stroke="#657078"
              strokeWidth="2.5"
              fill="none"
            />
          ))}
        </g>
      </g>
    );
  if (action === "grind")
    return (
      <g className="grind" transform="rotate(35)">
        <rect
          x="-14"
          y="-96"
          width="28"
          height="112"
          rx="14"
          fill="#383938"
          stroke="#24231e"
          strokeWidth="2"
        />
        <rect x="-9" y="-90" rx="6" width="9" height="94" fill="#595d5e" />
      </g>
    );
  if (action === "cut")
    return (
      <g className="knife">
        <path d="M-10-54H9V47Q-12 35-10-54" fill="#bdc5c5" stroke="#777" />
        <path d="M8-51V44" stroke="white" strokeWidth="3" />
        <rect x="-9" y="-98" width="16" height="52" rx="5" fill="#4e2e1b" />
      </g>
    );
  if (!["stir", "flip", "fold", "lift", "serve"].includes(action)) return null;
  return (
    <g
      className={
        "tool " + (action === "stir" || action === "fold" ? "stir" : "slide")
      }
    >
      <g transform="rotate(52)">
        <rect
          x="-6"
          y="-122"
          width="12"
          height="112"
          rx="5"
          fill="#bc6933"
          stroke="#753713"
        />
        <path
          d="M-6-33Q-23-21-18 10Q0 18 18 10Q23-21 6-33"
          stroke="#78451c"
          strokeWidth="2"
          fill={action === "lift" ? "#a6aca8" : "#d9904b"}
        />
        {[-8, 0, 8].map((x) => (
          <path
            key={x}
            d={"M" + x + " -14v17"}
            stroke="#774220"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
  );
}
export function Demo({ title, dish }: { title: string; dish: string }) {
  const [paused, set] = useState(false),
    [manual, setManual] = useState(false);
  useEffect(() => {
    set(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const id = useId();
  if (!Object.hasOwn(scenes, title)) return null;
  const [action, base] = scenes[title];
  const food = action === "lift" && dish === "Bakwan Sayur" ? "bakwan" : base;
  const board = action === "cut" || action === "pick",
    bowl = ["whisk", "fold", "serve", "shape", "grind"].includes(action),
    hot = !board && !bowl;
  const paint = (key: string) => "url(#" + id + key + ")";
  return (
    <figure className={"demo " + (paused ? "paused" : manual ? "manual" : "")}>
      <svg
        viewBox="0 0 360 180"
        role="img"
        aria-label={"Ilustrasi memasak · " + title}
      >
        <defs>
          {[
            ["wall", "#545555", "#13191d"],
            ["wood", "#f9cf90", "#d49656"],
            ["ceramic", "#fffdf6", "#ddd1b4"],
            ["oil", "#c98521", "#74380c"],
          ].map(([k, a, b]) => (
            <radialGradient key={k} id={id + k}>
              <stop stopColor={a} />
              <stop offset="1" stopColor={b} />
            </radialGradient>
          ))}
        </defs>
        <g transform="translate(176 90)">
          <ellipse cy="6" rx="81" ry="77" fill="#7437001c" />
          {board ? (
            <>
              <rect
                x="-104"
                y="-70"
                width="208"
                height="140"
                rx="16"
                fill={paint("wood")}
                stroke="#bd7e3c"
                strokeWidth="3"
              />
              {scatter(12, 70).map((t, i) => (
                <path
                  key={t}
                  d={"M-92 " + (i * 11 - 59) + "q70 5 184 0"}
                  stroke="#a4652b30"
                  fill="none"
                />
              ))}
            </>
          ) : (
            <>
              {hot && (
                <g transform="rotate(6)">
                  <rect
                    x="62"
                    y="-10"
                    width="102"
                    height="20"
                    rx="9"
                    fill="#353432"
                  />
                  <rect
                    x="83"
                    y="-7"
                    width="75"
                    height="14"
                    rx="7"
                    fill="#94502a"
                  />
                  <path d="M87-4h64" stroke="#e3a262" strokeWidth="2" />
                  <circle cx="149" r="4" fill="#f9ead4" />
                </g>
              )}
              <circle
                r="76"
                fill={
                  hot || action === "grind" ? paint("wall") : paint("ceramic")
                }
                stroke={hot ? "#77716c" : "#fdf8eb"}
                strokeWidth="3"
              />
              <circle
                r="63"
                fill={
                  action === "fry"
                    ? paint("oil")
                    : action === "boil" || action === "drop"
                      ? food === "chicken"
                        ? "#bf791b"
                        : "#98aea0"
                      : action === "shape"
                        ? "#ffbf22"
                        : action === "fold"
                          ? "#f8dc99"
                          : "none"
                }
                stroke="#ffffff55"
                strokeWidth="1.5"
              />
              {hot && (
                <path
                  d="M-69 12A70 70 0 0 1 14-69"
                  stroke="#ffffff55"
                  fill="none"
                  strokeWidth="3"
                />
              )}
            </>
          )}
          {action === "pour" && <Contents food="greens" action={action} />}
          {action === "drop" && (
            <Contents
              food={food === "spinach" ? "corn" : "stem"}
              action={action}
            />
          )}
          {action === "lift" && (
            <g stroke="#aca899">
              {Array.from({ length: 13 }, (_, i) => (
                <path key={i} d={"M-52 " + (i * 8 - 48) + "h104"} />
              ))}
            </g>
          )}
          {["flip", "lift", "serve"].includes(action) && (
            <Tool action={action} />
          )}
          <g className={"motion-" + action}>
            <Contents action={action} food={food} />
          </g>
          {food === "rice" && action === "serve" && (
            <g className="motion-drop">
              <Sunny />
            </g>
          )}
          {action === "pour" && (
            <g className="jug">
              <circle
                cx="-53"
                cy="-53"
                r="33"
                fill="#ffbd12"
                stroke="#fff"
                strokeWidth="6"
              />
              <path
                d="M-45-44Q-7-32 0 0"
                strokeWidth="14"
                stroke="#ffc433"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}
          {action === "pick" && (
            <g className="pluck">
              <path
                d="M10-10Q22-47 57-46Q58-7 10-10"
                fill="#5f9f39"
                stroke="#325224"
                strokeWidth="2"
              />
              <path d="M10-10L49-41" stroke="#abc76b" strokeWidth="3" />
            </g>
          )}
          {hot &&
            scatter(18, 59).map((t, i) => (
              <g key={t} transform={t}>
                <circle
                  className="bubble"
                  style={{ animationDelay: -i * 0.13 + "s" }}
                  r={(i % 3) + 1.5}
                  stroke="white"
                  fill="#fff3"
                />
              </g>
            ))}
          {!["flip", "lift", "serve"].includes(action) && (
            <Tool action={action} />
          )}
          {hot &&
            [-31, 0, 31].map((x, i) => (
              <g key={x} transform={"translate(" + x + " -15)"}>
                <path
                  className="steam"
                  style={{ animationDelay: -i * 0.72 + "s" }}
                  d="M0 0q-10-13 0-23t0-22"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>
            ))}
        </g>
      </svg>
      <button
        className="pauseDemo"
        aria-label={paused ? "Putar animasi" : "Jeda animasi"}
        onClick={() => {
          setManual(true);
          set(!paused);
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </figure>
  );
}
