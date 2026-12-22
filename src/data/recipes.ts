import { photo } from "./config";
import { recipePhotos } from "./recipe-photos";
type Step = [string, string, string, number?];
// Curated recipes adapted from the official @resepsatset_rudy Instagram
// captions; `source` is the exact reel and the dish photo is cropped from
// that reel's thumbnail, credited on the detail page and recipe cards.
type Curated = { source: string };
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
  curated?: Curated,
) {
  const slug = title.toLowerCase().replaceAll(" ", "-");
  return {
    ...(curated
      ? { image: recipePhotos[slug], imageSourceUrl: curated.source }
      : photo(i)),
    slug,
    title,
    main,
    time,
    serves,
    pan,
    description,
    tip,
    level: advanced ? "Menengah" : "Pemula",
    budget: main === "Ayam" || main === "Mie" ? "Standar" : "Hemat",
    source:
      curated?.source ??
      (i === 0 ? "https://www.instagram.com/reel/DgjKXzCCWOf/" : undefined),
    ingredients: items.split("|").flatMap((group, g) =>
      group.split(",").map((line) => {
        const [amount, unit, ...words] = line.trim().split(" ");
        return {
          qty: Number(amount),
          unit,
          name: words.join(" "),
          group:
            curated || i === 0
              ? "Bahan " + (g + 1)
              : ["Bahan utama", "Bumbu & pelengkap"][g],
        };
      }),
    ),
    // refs: one digit per ingredient position, or comma-separated positions
    // when a recipe has more than ten ingredients.
    steps: steps.map(([title, text, refs, seconds]) => ({
      title,
      text,
      refs: refs
        ? refs.includes(",")
          ? refs.split(",").map(Number)
          : refs.split("").map(Number)
        : [],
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
  // Curated from the official @resepsatset_rudy Instagram captions
  // (checked 2026-12-22). Amounts follow the captions; steps are
  // rewritten in short form. Time and servings are editorial estimates.
  recipe(
    20,
    "Sambal Hijau Padang",
    "Sayur",
    20,
    4,
    [3, 5],
    "Sambal cabai hijau kasar beraroma daun jeruk, pendamping lauk dan nasi hangat.",
    "Tusuk cabai rawit hijau dengan garpu sebelum digoreng agar tidak meletus.",
    "8 buah Cabai hijau potong 4,20 buah Cabai rawit hijau utuh,10 buah Bawang merah belah 2,3 buah Tomat hijau potong 2|100 ml Minyak goreng,4 lembar Daun jeruk sobek,1 sdt Garam,1 sdm Air,1 saset Ladaku merica bubuk,2 sdt Desaku bawang putih bubuk",
    [
      ["Goreng bahan 1", "Panaskan minyak, goreng cabai, bawang merah dan tomat hijau sampai layu.", "01234", 180],
      ["Chopper kasar", "Angkat bahan 1 lalu chopper kasar. Sisihkan.", "0123"],
      ["Tumis daun jeruk", "Panaskan kembali minyaknya, tumis daun jeruk sampai harum.", "45", 60],
      ["Masak sambal", "Masukkan bahan 1 dan garam, tumis sampai harum. Tambahkan air dan Ladaku, masak sampai tanak.", "0123678", 240],
      ["Bumbui terakhir", "Matikan api, masukkan Desaku bawang putih bubuk dan aduk rata. Sajikan.", "9"],
    ],
    false,
    { source: "https://www.instagram.com/reel/DLqsiLkvy5B/" },
  ),
  recipe(
    21,
    "Tumis Kol",
    "Sayur",
    15,
    3,
    [3, 5],
    "Kol dan wortel ditumis saus kecap tiram yang gurih manis, cepat dan hemat.",
    "Masukkan kol terakhir dan aduk sesaat saja supaya tetap renyah.",
    "2 sdt Kecap manis,2 sdt Saus tiram,1 sdt Desaku cabe bubuk,2 sdt Desaku bawang putih bubuk,0.5 sdt Ladaku merica bubuk,1 sdm Air|4 sdm Minyak goreng,4 buah Bawang merah rajang|50 gram Wortel potong korek api,250 gram Kol potong melebar,2 sdm Air",
    [
      ["Campur saus", "Campurkan bahan 1 dalam mangkuk, aduk sampai larut. Sisihkan.", "0,1,2,3,4,5"],
      ["Tumis bawang", "Panaskan minyak, tumis bawang merah hingga harum dan matang.", "6,7", 90],
      ["Masukkan saus", "Masukkan campuran saus, aduk merata.", "0,1,2,3,4,5", 30],
      ["Masak wortel", "Masukkan wortel dan air, aduk sampai wortel berubah warna dan layu.", "8,10", 120],
      ["Masukkan kol", "Masukkan kol, aduk sesaat hingga cukup matang. Angkat dan sajikan.", "9", 60],
    ],
    false,
    { source: "https://www.instagram.com/reel/DKTVFMxPzW1/" },
  ),
  recipe(
    22,
    "Tomat Telur Orak-arik",
    "Telur",
    15,
    2,
    [0, 1],
    "Telur orak-arik lembut dengan tomat segar dan kuah bumbu ringan.",
    "Tunggu telur mengembang dan harum dulu sebelum diorak-arik.",
    "2 butir Telur,0.25 sdt Garam|2 sdm Minyak goreng,2 buah Tomat potong,1 batang Daun bawang bagian hijau rajang|100 ml Air,2 sdt Desaku bawang putih bubuk,0.5 sdt Ladaku merica bubuk,0.5 sdt Garam,0.5 sdt Gula",
    [
      ["Kocok telur", "Kocok lepas telur bersama garam.", "01"],
      ["Orak-arik telur", "Panaskan minyak, tuang kocokan telur. Tunggu sampai mengembang dan harum, lalu orak-arik.", "012", 120],
      ["Masak tomat", "Masukkan sebagian tomat, masak sampai tomat hancur.", "3", 120],
      ["Tambahkan bumbu", "Masukkan bahan 3, masak sampai mendidih.", "56789", 120],
      ["Sajikan", "Masukkan sisa tomat dan daun bawang, masak sebentar lalu hidangkan.", "34", 60],
    ],
    false,
    { source: "https://www.instagram.com/reel/DLlosYBvB-O/" },
  ),
  recipe(
    23,
    "Sambal Tempong",
    "Sayur",
    15,
    4,
    [1, 0],
    "Sambal rawit segar pedas asam dengan tomat ranti dan perasan jeruk limau.",
    "Ulek kasar saja supaya sambal berair dan teksturnya tetap terasa.",
    "1 sdm Desaku cabe bubuk,2 sdm Air|20 buah Cabai rawit,1 sdm Gula pasir,1.5 sdt Garam,1 sdm Terasi bakar,20 gram Gula merah,4 buah Tomat ranti rajang,1 buah Jeruk limau",
    [
      ["Ulek cabai", "Ulek kasar cabai rawit, garam dan gula pasir.", "234"],
      ["Tambahkan terasi", "Masukkan terasi bakar dan gula merah, ulek lagi.", "56"],
      ["Buat pasta cabe", "Campur Desaku cabe bubuk dengan air sampai menjadi pasta, lalu masukkan ke cobek.", "01"],
      ["Ulek tomat", "Masukkan tomat rajang, ulek kasar sampai sambal berair.", "7"],
      ["Peras jeruk limau", "Potong jeruk limau, buang bijinya, peras ke cobek. Masukkan juga kulitnya dan ulek sambil diratakan. Hidangkan.", "8"],
    ],
    false,
    { source: "https://www.instagram.com/reel/DP2q-W2j1Eq/" },
  ),
  recipe(
    24,
    "Ayam Masak Kecap",
    "Ayam",
    50,
    4,
    [3, 2],
    "Ayam dimarinasi kecap dan bumbu bubuk, lalu dimasak sampai kuahnya mengental.",
    "Diamkan marinasi minimal 30 menit supaya bumbu meresap.",
    "500 gram Ayam,0.5 saset Desaku marinasi,5 sdm Kecap manis,1 sdt Ladaku merica bubuk,2 sdt Desaku bawang putih bubuk,3 sdm Air|3 sdm Minyak goreng,8 buah Bawang merah rajang,2 cm Jahe memarkan,3 cm Lengkuas memarkan,2 lembar Daun salam|250 ml Air",
    [
      ["Marinasi ayam", "Campurkan semua bahan 1 dalam wadah, kocok sampai rata. Diamkan minimal 30 menit.", "0,1,2,3,4,5", 1800],
      ["Tumis bawang", "Tumis bawang merah dengan minyak sampai harum.", "6,7", 120],
      ["Tumis rempah", "Masukkan jahe, lengkuas dan daun salam, tumis sampai mengeluarkan aroma.", "8,9,10", 60],
      ["Masak ayam", "Masukkan ayam marinasi, masak sampai berubah warna dan kecap berbuih.", "0,1,2,3,4,5", 300],
      ["Ungkep tertutup", "Masukkan air, masak 10 menit dengan api sedang dan wajan tertutup.", "11", 600],
      ["Kentalkan kuah", "Lanjutkan memasak sampai ayam matang dan kekentalan kuah sesuai selera. Hidangkan.", "0", 300],
    ],
    false,
    { source: "https://www.instagram.com/reel/DHaTFndTzhZ/" },
  ),
  recipe(
    25,
    "Tempe Mendoan",
    "Tempe",
    20,
    4,
    [9, 2],
    "Tempe berbalut adonan gurih yang digoreng setengah matang, lembut dan lemas khas mendoan.",
    "Tempe biasa yang diiris tipis melebar bisa menggantikan tempe mendoan. Tambahkan Ladaku ke adonan bila suka.",
    "150 gram Tepung terigu,3 sdm Tepung tapioka,1 saset Desaku marinasi,2 sdt Desaku bawang putih bubuk,300 ml Air|250 gram Tempe mendoan,1 batang Bawang prei bagian hijau rajang",
    [
      ["Buat adonan", "Campur bahan 1, aduk rata.", "01234"],
      ["Tambahkan daun bawang", "Masukkan bawang prei rajang, aduk sesaat.", "6"],
      ["Celupkan tempe", "Celupkan tempe ke adonan hingga terlumuri merata.", "5"],
      ["Goreng setengah matang", "Langsung goreng dalam minyak panas sampai setengah matang, jangan sampai kering. Hidangkan.", "5", 180],
    ],
    false,
    { source: "https://www.instagram.com/reel/De1X0WPS_Cb/" },
  ),
  recipe(
    26,
    "Tumis Sawi Putih",
    "Sayur",
    15,
    3,
    [3, 5],
    "Sawi putih ditumis dengan telur orak-arik dan bumbu bawang putih.",
    "Masak sawi sampai tiga perempat matang dulu sebelum bumbu masuk.",
    "4 sdm Minyak goreng,5 buah Bawang merah rajang,1 butir Telur kocok lepas,250 gram Sawi putih potong 3 cm|2 sdm Air,1.5 sdt Garam,1 sdt Gula pasir,2 sdt Desaku bawang putih bubuk,0.5 sdt Ladaku merica bubuk",
    [
      ["Tumis bawang", "Tumis bawang merah dengan minyak sampai harum dan matang.", "01", 90],
      ["Orak-arik telur", "Masukkan telur, orak-arik sampai cukup matang.", "2", 90],
      ["Masak sawi", "Masukkan sawi putih, masak sampai tiga perempat matang.", "3", 180],
      ["Bumbui", "Masukkan bahan 2, masak sampai matang. Hidangkan.", "45678", 120],
    ],
    false,
    { source: "https://www.instagram.com/reel/DGUs2pfTBVc/" },
  ),
  recipe(
    27,
    "Kering Tempe",
    "Tempe",
    35,
    6,
    [9, 2],
    "Tempe dan kacang goreng berbalut bumbu balado pekat, awet disimpan dalam wadah rapat.",
    "Tunggu bumbu mulai dingin sebelum tempe masuk supaya tetap kering dan renyah.",
    "300 gram Tempe potong korek api,100 gram Kacang goreng|1 buah Tomat,8 buah Bawang merah|1 saset Desaku bumbu balado,150 ml Air|5 sdm Minyak goreng,0.5 sdt Garam,4 sdm Gula",
    [
      ["Goreng tempe", "Goreng tempe potong korek api sampai kering, lalu tiriskan.", "06", 300],
      ["Haluskan bumbu", "Haluskan tomat dan bawang merah.", "23"],
      ["Tumis bumbu halus", "Tumis bumbu halus dengan minyak sampai harum dan matang.", "236", 180],
      ["Masak bumbu balado", "Campur Desaku bumbu balado dengan air, tuang ke tumisan. Masukkan gula dan garam, masak sampai pecah minyak dan pekat.", "4578", 240],
      ["Balut tempe", "Matikan kompor, tunggu bumbu mulai dingin, lalu masukkan tempe dan kacang. Aduk sampai terbalut rata.", "01"],
      ["Simpan", "Tunggu sampai dingin, simpan dalam wadah dan tutup rapat.", ""],
    ],
    false,
    { source: "https://www.instagram.com/reel/DMl_wZVv4w0/" },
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
