import { photo } from "./config";
type Step = [string, string, string, number?];
function recipe(
  i: number,
  title: string,
  main: string,
  time: number,
  serves: number,
  pan: number[],
  description: string,
  tip: string,
  items: string,
  steps: Step[],
  advanced = false,
) {
  return {
    ...photo(i),
    slug: title.toLowerCase().replaceAll(" ", "-"),
    title,
    main,
    time,
    serves,
    pan,
    description,
    tip,
    level: advanced ? "Menengah" : "Pemula",
    budget: main === "Ayam" || main === "Mie" ? "Standar" : "Hemat",
    source: i === 0 ? "https://www.instagram.com/reel/DgjKXzCCWOf/" : undefined,
    ingredients: items.split("|").flatMap((group, g) =>
      group.split(",").map((line) => {
        const [amount, unit, ...words] = line.trim().split(" ");
        return {
          qty: Number(amount),
          unit,
          name: words.join(" "),
          group:
            i === 0
              ? "Bahan " + (g + 1)
              : ["Bahan utama", "Bumbu & pelengkap"][g],
        };
      }),
    ),
    steps: steps.map(([title, text, refs, seconds]) => ({
      title,
      text,
      refs: refs.split("").map(Number),
      seconds,
    })),
  };
}
export type Recipe = ReturnType<typeof recipe>;
export const recipes = [
  recipe(
    0,
    "Telur Dadar Sayur",
    "Telur",
    15,
    2,
    [0, 7, 1, 6],
    "Telur dadar berisi sayuran dan bawang prei, nikmat dengan nasi hangat dan sambal terasi.",
    "Tiriskan sayur setelah dicuci supaya dadar tidak berair. Untuk pan kecil, masak bertahap.",
    "3 butir Telur,1 sdt Desaku bawang putih bubuk,0.5 sdt Ladaku merica bubuk,0.5 sdt Garam|5 sdm Minyak goreng,1 batang Bawang prei iris,100 gram Kangkung rajang kasar atau taoge",
    [
      [
        "Kocok telur",
        "Kocok telur bersama bawang putih bubuk, merica dan garam sampai rata. Sisihkan.",
        "0123",
      ],
      [
        "Tumis sayuran",
        "Panaskan minyak dengan api sedang. Tumis bawang prei dan sayur hingga layu.",
        "456",
        120,
      ],
      [
        "Tuang telur",
        "Tuang kocokan telur ke wajan. Aduk bagian tengah perlahan sampai mulai mengental.",
        "0123",
        60,
      ],
      [
        "Balik dadar",
        "Setelah bagian bawah matang, balik dengan spatula lebar. Masak sampai kedua sisi dan tengahnya matang.",
        "0",
        120,
      ],
      [
        "Sajikan",
        "Angkat dan sajikan hangat dengan nasi dan sambal terasi sesuai selera.",
        "",
      ],
    ],
  ),
  recipe(
    1,
    "Mie Goreng Rumahan",
    "Mie",
    20,
    2,
    [3, 5],
    "Mie manis gurih dengan kol yang masih renyah.",
    "Jangan rebus mie sampai terlalu lunak karena akan dimasak lagi.",
    "150 gram Mie telur,100 gram Kol iris,1 butir Telur|2 siung Bawang putih cincang,2 sdm Kecap manis,1 sdm Minyak goreng,0.25 sdt Garam",
    [
      [
        "Rebus mie",
        "Rebus mie sesuai petunjuk kemasan hingga lentur lalu tiriskan.",
        "0",
      ],
      [
        "Tumis bawang",
        "Tumis bawang putih dalam minyak sampai harum.",
        "35",
        45,
      ],
      [
        "Orak-arik telur",
        "Masukkan telur dan orak-arik hingga matang.",
        "2",
        90,
      ],
      [
        "Aduk mie",
        "Tambahkan kol, mie, kecap dan garam. Aduk sampai kol sedikit layu dan bumbu merata.",
        "0146",
        120,
      ],
    ],
  ),
  recipe(
    2,
    "Ayam Goreng Bumbu Kuning",
    "Ayam",
    50,
    4,
    [9, 2, 8],
    "Ayam berbumbu kunyit dan ketumbar dengan bagian luar keemasan.",
    "Tiriskan ayam sebelum digoreng. Untuk grill pan, oles sedikit minyak dan panggang ayam yang sudah matang.",
    "800 gram Ayam potong kecil,500 ml Air,400 ml Minyak goreng|4 siung Bawang putih,1 sdt Kunyit bubuk,1 sdt Ketumbar bubuk,1 sdt Garam",
    [
      [
        "Haluskan bumbu",
        "Ulek bawang putih dengan kunyit, ketumbar dan garam.",
        "3456",
      ],
      [
        "Ungkep ayam",
        "Didihkan ayam, air dan bumbu. Tutup dan kecilkan api. Masak hingga matang sepenuhnya, tambah air bila perlu.",
        "013456",
        1800,
      ],
      [
        "Tiriskan",
        "Angkat ayam matang dan tiriskan hingga permukaannya kering.",
        "0",
      ],
      [
        "Goreng ayam",
        "Goreng bertahap dengan api sedang sampai keemasan. Tiriskan.",
        "02",
        240,
      ],
    ],
    true,
  ),
  recipe(
    3,
    "Tumis Kangkung Bawang Putih",
    "Sayur",
    10,
    2,
    [5, 3],
    "Kangkung segar ditumis cepat dengan irisan cabai merah.",
    "Masukkan batang lebih dulu untuk tekstur yang merata.",
    "1 ikat Kangkung|3 siung Bawang putih iris,2 buah Cabai merah iris,1 sdm Minyak goreng,0.5 sdt Garam,2 sdm Air",
    [
      [
        "Petik kangkung",
        "Pisahkan batang muda dan daun, cuci bersih dan tiriskan.",
        "0",
      ],
      [
        "Tumis bumbu",
        "Panaskan minyak dan tumis bawang bersama cabai hingga harum.",
        "123",
        45,
      ],
      [
        "Masak batang",
        "Masukkan batang kangkung bersama air dan garam. Aduk cepat.",
        "045",
        60,
      ],
      [
        "Tambahkan daun",
        "Masukkan daun, aduk hingga layu dan segera sajikan.",
        "0",
        60,
      ],
    ],
  ),
  recipe(
    4,
    "Nasi Goreng Telur",
    "Nasi",
    15,
    2,
    [3, 5, 6],
    "Nasi goreng kecap dengan telur ceplok dan taburan daun bawang.",
    "Gunakan nasi yang sudah dingin dan tidak menggumpal.",
    "400 gram Nasi matang,2 butir Telur|2 siung Bawang putih cincang,2 sdm Kecap manis,2 sdm Minyak goreng,1 batang Daun bawang iris,0.5 sdt Garam",
    [
      [
        "Ceplok telur",
        "Goreng telur dengan sebagian minyak sampai matang lalu sisihkan.",
        "14",
        180,
      ],
      [
        "Tumis bawang",
        "Tumis bawang putih dalam sisa minyak sampai harum.",
        "24",
        45,
      ],
      [
        "Goreng nasi",
        "Masukkan nasi, kecap dan garam. Aduk hingga rata dan panas menyeluruh.",
        "036",
        180,
      ],
      [
        "Tata di piring",
        "Taburi daun bawang lalu tambahkan telur ceplok.",
        "15",
      ],
    ],
  ),
  recipe(
    5,
    "Tempe Orek Kecap",
    "Tempe",
    25,
    3,
    [2, 4],
    "Potongan tempe renyah bersalut kecap dan cabai.",
    "Kecilkan api sebelum menambahkan kecap agar tidak gosong.",
    "250 gram Tempe iris tipis,150 ml Minyak goreng|3 siung Bawang merah iris,2 buah Cabai merah iris,2 sdm Kecap manis,0.25 sdt Garam",
    [
      ["Goreng tempe", "Goreng tempe hingga garing lalu tiriskan.", "01", 300],
      [
        "Tumis bumbu",
        "Sisakan sedikit minyak. Tumis bawang dan cabai hingga wangi.",
        "123",
        90,
      ],
      [
        "Buat saus",
        "Masukkan kecap dan garam dengan api kecil hingga berbuih.",
        "45",
        30,
      ],
      [
        "Balut tempe",
        "Masukkan tempe, aduk cepat sampai tersalut rata.",
        "0",
        45,
      ],
    ],
  ),
  recipe(
    6,
    "Bakwan Sayur",
    "Sayur",
    30,
    4,
    [9, 2],
    "Gorengan renyah berisi kol, wortel dan daun bawang.",
    "Goreng sedikit demi sedikit agar minyak tetap panas.",
    "150 gram Tepung terigu,100 gram Kol iris,1 buah Wortel serut,1 batang Daun bawang iris,180 ml Air,400 ml Minyak goreng|2 siung Bawang putih halus,0.5 sdt Garam",
    [
      [
        "Buat adonan",
        "Aduk tepung, bawang dan garam sambil menuangkan air sedikit demi sedikit hingga kental.",
        "0467",
      ],
      [
        "Campur sayur",
        "Lipat kol, wortel dan daun bawang ke dalam adonan.",
        "123",
      ],
      [
        "Goreng bakwan",
        "Sendokkan adonan tipis-tipis ke minyak panas. Balik dan goreng sampai matang keemasan.",
        "5",
        240,
      ],
      ["Tiriskan", "Angkat ke rak kawat supaya tetap renyah.", ""],
    ],
    true,
  ),
  recipe(
    7,
    "Sambal Terasi",
    "Sayur",
    15,
    4,
    [1, 0],
    "Sambal tomat pedas dengan aroma terasi goreng.",
    "Belah cabai sebelum ditumis agar tidak meletup.",
    "6 buah Cabai merah,1 buah Tomat,3 siung Bawang merah|1 sdt Terasi,0.5 sdt Gula,0.25 sdt Garam,1 sdm Minyak goreng",
    [
      ["Potong bahan", "Belah cabai, tomat dan bawang merah.", "012"],
      [
        "Tumis hingga lunak",
        "Tumis potongan bahan dan terasi dalam minyak hingga lunak dan matang.",
        "01236",
        240,
      ],
      [
        "Ulek sambal",
        "Pindahkan ke cobek. Ulek dengan gula dan garam sesuai tekstur yang disukai.",
        "45",
      ],
    ],
  ),
  recipe(
    8,
    "Sayur Bening Bayam",
    "Sayur",
    20,
    3,
    [4, 9],
    "Kuah ringan dengan bayam muda dan jagung manis.",
    "Gunakan wajan berdinding tinggi dan masukkan bayam terakhir.",
    "1 ikat Bayam,1 buah Jagung manis pipil,800 ml Air|3 siung Bawang merah iris,0.5 sdt Garam,0.5 sdt Gula",
    [
      ["Siapkan bayam", "Petik daun dan batang muda lalu cuci bersih.", "0"],
      [
        "Rebus jagung",
        "Didihkan air dengan bawang merah. Rebus jagung sampai empuk.",
        "123",
        480,
      ],
      [
        "Masak bayam",
        "Tambahkan bayam, gula dan garam. Masak sampai bayam layu.",
        "045",
        90,
      ],
    ],
  ),
  recipe(
    9,
    "Perkedel Kentang",
    "Sayur",
    40,
    4,
    [0, 9],
    "Perkedel lembut beraroma seledri dengan lapisan telur.",
    "Dinginkan kentang lumat sebelum dibentuk agar lebih kokoh.",
    "500 gram Kentang kupas,1 butir Telur,250 ml Minyak goreng|1 batang Seledri cincang,2 sdm Bawang goreng,0.5 sdt Garam,0.25 sdt Merica bubuk",
    [
      [
        "Goreng kentang",
        "Potong kentang tipis lalu goreng hingga empuk. Tiriskan.",
        "02",
        480,
      ],
      [
        "Lumatkan",
        "Tumbuk kentang bersama seledri, bawang goreng, garam dan merica.",
        "03456",
      ],
      [
        "Bentuk perkedel",
        "Setelah dingin, bentuk bulatan pipih dan celupkan ke telur kocok.",
        "01",
      ],
      [
        "Goreng hingga matang",
        "Goreng dalam minyak panas hingga kedua sisi keemasan dan telur matang.",
        "2",
        180,
      ],
    ],
    true,
  ),
];
export function quantity(n: number) {
  return [Math.floor(n) || "", ["", "¼", "½", "¾"][Math.round((n % 1) * 4)]]
    .filter(Boolean)
    .join(" ");
}
export function amount(item: Recipe["ingredients"][number], scale: number) {
  return quantity(item.qty * scale) + " " + item.unit;
}
