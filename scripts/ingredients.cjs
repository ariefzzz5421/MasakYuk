// Original vector illustrations for the ingredient list and cook mode.
const fs = require("node:fs");
const p = (d, f = "none", s = "#69452c", w = 1.6) =>
  '<path d="' +
  d +
  '" fill="' +
  f +
  '" stroke="' +
  s +
  '" stroke-width="' +
  w +
  '"/>';
const e = (x, y, a, b, f, s = "#69452c") =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  a +
  '" ry="' +
  b +
  '" fill="' +
  f +
  '" stroke="' +
  s +
  '" stroke-width="1.4"/>';
const g = (t, c) => '<g transform="' + t + '">' + c + "</g>";
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const draw = (id, c) =>
  fs.writeFileSync(
    "public/bahan/" + id + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" stroke-linecap="round" stroke-linejoin="round">' +
      e(32, 54, 23, 3, "#4c250b19", "none") +
      c +
      "</svg>",
  );
const shine = p("M18 32q1-7 7-10", "none", "#ffffffad", 3);
const egg =
  p("M15 37C15 24 23 8 32 8S49 24 49 37C49 61 15 61 15 37Z", "#de9253") +
  p("M19 32q1-9 8-16", "none", "#ffdb9d", 4);
draw(
  "telur",
  g("translate(-6 0) rotate(-18 32 32)", egg) +
    g(
      "translate(20 15) scale(.77) rotate(19 32 32)",
      egg.replace("#de9253", "#ffc580"),
    ),
);
const leaf = (color) =>
  p("M32 48Q6 32 32 5Q57 24 32 48", color, "#315e31") +
  p("M32 56V17M32 37l-7-8M32 32l7-9", "none", "#dbeb9a", 2);
for (let [name, c] of [
  ["bayam", "#348348"],
  ["kangkung", "#71ad3e"],
  ["seledri", "#509435"],
])
  draw(
    name,
    repeat(5, (i) =>
      g(
        "rotate(" +
          [-36, 36, -19, 19, 0][i] +
          " 32 54) translate(32 54) scale(" +
          (name === "kangkung" ? 0.46 : name === "seledri" ? 0.53 : 0.78) +
          " " +
          (0.83 + i * 0.04) +
          ") translate(-32 -54)",
        leaf(i % 2 ? c : "#7bbd45"),
      ),
    ) + p("M24 48h16", "none", "#d6ab51", 4),
  );
for (let [id, c] of [
  ["prei", "#327442"],
  ["daun", "#63a737"],
])
  draw(
    id,
    repeat(3, (i) =>
      g(
        "rotate(" + (i * 18 + 7) + " 20 49)",
        p("M16 54V8h8v46z", c, "#325736") +
          p("M16 35l4-9 4 7v21h-8z", "#f6f6d8", "#91af59") +
          e(20, 54, 4, 2, "#faf5da"),
      ),
    ) + p("M14 42l18 6", "none", "#cf742d", 4),
  );
draw(
  "kol",
  e(32, 32, 24, 22, "#d7ed94", "#54732f") +
    repeat(3, (i) =>
      g(
        "rotate(" + i * 120 + " 32 33)",
        p("M32 38Q-2 49 10 23Q20 10 32 38", "#abce65", "#507937") +
          p("M10 26L30 37", "none", "#f5f8c0", 3),
      ),
    ),
);
for (let [id, c] of [
  ["putih", "#fff4d4"],
  ["merah", "#db6591"],
])
  draw(
    id,
    p(
      "M29 8l6 2C32 24 55 21 55 39Q54 55 32 53Q7 55 9 36C11 23 32 26 29 8Z",
      c,
    ) +
      p("M31 20C18 29 17 48 29 53M34 20Q52 42 35 53M30 53l-3 4m6-4 3 4") +
      shine,
  );
draw(
  "tomat",
  e(32, 34, 24, 21, "#ed4b2f") +
    p(
      "M31 15L16 12L25 19L20 24L32 21L44 27L39 18L49 15H34L36 6H31Z",
      "#56953c",
      "#386029",
    ) +
    shine,
);
draw(
  "cabai",
  p("M7 51Q29 48 35 24C41 9 57 20 50 32Q36 56 7 51", "#f23d23") +
    p(
      "M36 23L39 15L45 14Q45 4 55 6L50 10L49 16L55 24L46 20L44 26L42 20Z",
      "#5da337",
      "#417d30",
    ) +
    p("M19 49Q34 44 38 32", "none", "#ffac68", 3),
);
draw(
  "wortel",
  p("M9 56Q13 38 32 17C42 10 57 26 46 35Q24 53 9 56", "#ff8c24") +
    p("M37 17L37 5L45 14L54 5L51 19L60 18L49 27Z", "#75ad40", "#406b2d") +
    p("M26 25l7 6M19 36l6 4M32 45l-3-4"),
);
draw(
  "ayam",
  p("M31 34L49 14Q48 4 55 6Q60 8 57 14Q65 20 53 22L38 40Z", "#fff3d7") +
    p("M10 51C-1 39 16 12 38 23Q54 33 37 49Q22 62 10 51Z", "#f5a980") +
    shine,
);
draw(
  "kentang",
  g(
    "rotate(-29 32 32)",
    e(32, 33, 26, 19, "#e6ac5e") +
      shine +
      p("M33 20h2m5 18h2m-20 3h2m23-14h1", "none", "#a46a32", 3),
  ),
);
draw(
  "jagung",
  g(
    "rotate(29 32 32)",
    e(32, 31, 14, 26, "#ffcb33") +
      p(
        "M25 11v37m7-41v47m7-42v35M21 15h22M18 23h28M18 31h28M18 39h28",
        "none",
        "#db8611",
        2,
      ) +
      p("M32 57Q11 54 13 25L32 50L50 24Q52 48 32 57", "#6ba43a", "#417438"),
  ),
);
for (let [id, c] of [
  ["minyak", "#ffbf24"],
  ["kecap", "#542e22"],
  ["air", "#84d6eb"],
])
  draw(
    id,
    p(
      "M24 12H40V21Q48 26 48 33V52Q48 57 42 57H22Q16 57 16 52V33Q16 25 24 21Z",
      "#f8f9f1",
    ) +
      p("M19 32Q28 29 35 32L45 31V53H19Z", c, "none") +
      p("M23 35V49", "none", "#ffffffa6", 4) +
      p("M22 6H42V15H22Z", id === "air" ? "#258ebe" : "#cc4531"),
  );
for (let [id, c, edge] of [
  ["garam", "#fff", "#76adbd"],
  ["gula", "#ffeaca", "#d59c60"],
  ["kunyit", "#ffa50c", "#b55713"],
  ["ketumbar", "#b8874b", "#7f492a"],
  ["merica", "#907466", "#523826"],
  ["nasi", "#fffdf1", "#cfab7b"],
  ["tepung", "#fffcea", "#dfb276"],
  ["goreng", "#c57532", "#753b22"],
  ["mie", "#ffc642", "#be721f"],
]) {
  let food = p("M7 32L16 22L23 20L30 13L39 17L49 20L57 32Z", c, edge);
  if (id === "mie")
    food += repeat(4, (i) =>
      p("M12 " + (24 + 3 * i) + "q6-10 13-3t14-3t13 0", "none", edge, 1.7),
    );
  else
    food += repeat(12, (i) =>
      e(
        18 + ((i * 11) % 29),
        23 + ((i * 7) % 10),
        id === "nasi" || id === "goreng" ? 2.3 : 1,
        1,
        edge,
        "none",
      ),
    );
  draw(
    id,
    food +
      p(
        "M5 31Q32 38 59 31Q55 54 32 54Q9 54 5 31Z",
        id === "garam" ? "#73b9c4" : id === "gula" ? "#db9463" : "#d9693e",
      ) +
      p("M11 38Q29 45 53 38", "none", "#fff8df", 2.8),
  );
}
for (let [id, c] of [
  ["tempe", "#fcebbd"],
  ["terasi", "#984f39"],
])
  draw(
    id,
    p("M6 25L38 12L58 22V40L28 55L6 44Z", c) +
      p("M6 25L28 36L58 22V40L28 55L6 44Z", "#62280030") +
      p("M28 36V55") +
      repeat(14, (i) =>
        e(
          15 + ((i * 7) % 32),
          25 - ((i * 7) % 32) * 0.29 + ((i * 5) % 9),
          2.7,
          1.8,
          id === "tempe" ? "#cc9d56" : "#69351f",
          "none",
        ),
      ),
  );
