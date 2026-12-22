import { photo } from "./config";
import { recipePhotos } from "./recipe-photos";
type Step = [string, string, string, number?];
// Curated recipes adapted from the credited creators' Instagram captions;
// `source` is the exact reel when verified, otherwise the creator profile.
// `photo: true` means the dish photo is cropped from that reel's thumbnail.
// `groups` names the ingredient breakdown exactly as the caption groups it.
type Curated = {
  account: string;
  source: string;
  photo?: boolean;
  groups?: string[];
};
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
    ...(curated?.photo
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
    account: curated?.account ?? (i === 0 ? "resepsatset_rudy" : undefined),
    ingredients: items.split("|").flatMap((group, g) =>
      group.split(",").map((line) => {
        const [amount, unit, ...words] = line.trim().split(" ");
        return {
          qty: Number(amount),
          unit,
          name: words.join(" "),
          group:
            curated?.groups?.[g] ??
            (curated || i === 0
              ? "Bahan " + (g + 1)
              : ["Bahan utama", "Bumbu & pelengkap"][g]),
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
  // The four recipes after Kering Tempe come from other creators:
  // @martinpraja and @dapurade50 captions were read from the exact reel
  // (photo from its thumbnail); @hendrikpyong and @adekoerniawan_s amounts
  // were quoted from their Instagram captions in the articles checked
  // 2026-12-22, so credit links to the creator profile, not a guessed reel.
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DLqsiLkvy5B/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DKTVFMxPzW1/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DLlosYBvB-O/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DP2q-W2j1Eq/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DHaTFndTzhZ/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/De1X0WPS_Cb/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DGUs2pfTBVc/" },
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
    { account: "resepsatset_rudy", photo: true, source: "https://www.instagram.com/reel/DMl_wZVv4w0/" },
  ),
  recipe(
    28,
    "Sup Selada Ayam",
    "Ayam",
    20,
    3,
    [3, 9],
    "Sup ayam fillet berkuah gurih dengan selada yang masih renyah, tinggi protein dan serat.",
    "Masukkan selada paling akhir lalu matikan api supaya tetap renyah dan hijau.",
    "250 gram Paha ayam fillet,5 siung Bawang putih,1 batang Daun bawang,1000 ml Air|1 sdm Kecap asin,1 sdt Garam,0.5 sdt Kaldu bubuk,0.33 sdt Merica bubuk,0.5 bonggol Selada,2 sdt Minyak wijen",
    [
      ["Tumis bawang", "Tumis bawang putih dan daun bawang hingga kecoklatan.", "12", 120],
      ["Masak ayam", "Masukkan ayam, masak hingga berubah warna.", "0", 180],
      ["Didihkan kuah", "Masukkan air, didihkan.", "3", 240],
      ["Bumbui", "Bumbui dengan kecap asin, garam, kaldu bubuk, merica dan minyak wijen.", "45679"],
      ["Masak perlahan", "Kecilkan api, masak selama 10 menit.", "0", 600],
      ["Masukkan selada", "Masukkan selada, lalu matikan api.", "8"],
      ["Sajikan", "Sajikan bersama irisan daun bawang.", "2"],
    ],
    false,
    {
      account: "martinpraja",
      photo: true,
      groups: ["Bahan utama", "Bumbu & pelengkap"],
      source: "https://www.instagram.com/reel/DHAL-02zL5y/",
    },
  ),
  recipe(
    29,
    "Tumis Pare Kikil Tahu",
    "Sayur",
    30,
    4,
    [3, 5],
    "Tumisan ala warteg: pare, kikil empuk dan tahu sutra dengan bumbu iris pedas gurih.",
    "Remas pare dengan garam lalu cuci kembali supaya pahitnya berkurang.",
    "2 buah Pare potong,200 gram Kikil rebus daun salam,2 buah Tahu sutra potong dadu|5 siung Bawang merah,3 siung Bawang putih,5 buah Cabai merah keriting,5 buah Cabai rawit merah,2 batang Daun bawang|0.5 sdt Garam,1 sdt Kaldu jamur,1 sdt Gula pasir,0.25 sdt Lada bubuk,1 sdm Saus tiram,150 ml Air,1 sdm Minyak goreng",
    [
      ["Siapkan pare", "Potong pare, remas dengan garam, lalu cuci kembali dan tiriskan.", "0"],
      ["Tumis bumbu iris", "Panaskan minyak, tumis bawang merah, bawang putih, cabai dan daun bawang hingga harum.", "3,4,5,6,7,14", 120],
      ["Masukkan kikil dan tahu", "Masukkan kikil yang sudah direbus empuk dan tahu sutra, aduk rata.", "1,2", 180],
      ["Masukkan pare", "Masukkan pare, aduk hingga mulai layu.", "0", 180],
      ["Bumbui", "Tambahkan garam, kaldu jamur, gula, lada, saus tiram dan air. Masak hingga kuah menyusut dan bumbu meresap.", "8,9,10,11,12,13", 300],
    ],
    false,
    {
      account: "dapurade50",
      photo: true,
      groups: ["Bahan utama", "Bumbu iris", "Bumbu & pelengkap"],
      source: "https://www.instagram.com/reel/CdkZW45AX18/",
    },
  ),
  recipe(
    3,
    "Cah Telur Kangkung",
    "Telur",
    15,
    2,
    [3, 5],
    "Telur orak-arik dan kangkung disiram saus gurih manis pedas, menu hemat akhir bulan.",
    "Petik kangkung dan tiriskan sampai kering supaya saus tidak encer.",
    "2 butir Telur,5 siung Bawang putih iris,5 siung Bawang merah iris,2 buah Cabai merah besar iris,150 gram Kangkung|1 sdm Saus tiram,1.5 sdm Kecap manis,1.5 sdm Kecap asin,1 sdm Saus tomat,1 sdm Saus sambal,1 sdt Lada putih,1 sdt Gula,1 sdt Kaldu jamur,1 sdt Bawang putih bubuk,50 ml Air",
    [
      ["Siapkan bahan", "Petik kangkung, cuci bersih lalu tiriskan. Iris bawang merah, bawang putih dan cabai merah besar.", "1,2,3,4"],
      ["Orak-arik telur", "Kocok lepas telur. Panaskan sedikit minyak, masak telur sambil diaduk hingga orak-arik matang, angkat dan sisihkan.", "0", 120],
      ["Campur saus", "Campurkan semua bahan saus dan bumbu dalam wadah, aduk hingga rata.", "5,6,7,8,9,10,11,12,13,14"],
      ["Tumis bawang", "Tumis bawang merah, bawang putih dan cabai hingga harum.", "1,2,3", 90],
      ["Masak kangkung", "Masukkan kangkung dan saus, aduk cepat hingga kangkung layu.", "4,5,6,7,8,9,14", 120],
      ["Sajikan", "Masukkan kembali telur orak-arik, aduk rata dan hidangkan.", "0"],
    ],
    false,
    {
      account: "hendrikpyong",
      groups: ["Bahan utama", "Saus & bumbu"],
      source: "https://www.instagram.com/hendrikpyong",
    },
  ),
  recipe(
    8,
    "Buncis Telur Belacan",
    "Sayur",
    20,
    3,
    [3, 5],
    "Buncis dan telur dimasak bumbu halus belacan yang pedas gurih, favorit keluarga.",
    "Rebus buncis sebentar dengan sedikit garam hingga setengah matang supaya warna hijaunya tetap cerah.",
    "10 buah Cabai merah keriting,1 buah Cabai rawit merah,10 siung Bawang merah,4 siung Bawang putih,1 sdm Ebi|200 gram Buncis,1 sdm Ikan teri,0.5 buah Tomat,1 sdt Terasi,1 butir Telur|2 sdt Kaldu jamur,0.5 sdt Merica bubuk,0.5 sdt Garam,0.5 sdt Gula pasir",
    [
      ["Haluskan bumbu", "Haluskan cabai merah keriting, cabai rawit, bawang merah, bawang putih dan ebi.", "0,1,2,3,4"],
      ["Rebus buncis", "Cuci bersih buncis, potong sesuai selera. Rebus sebentar dengan sedikit garam hingga setengah matang, angkat dan tiriskan.", "5", 180],
      ["Tumis bumbu halus", "Tumis bumbu halus bersama terasi dan ikan teri hingga harum dan matang.", "0,1,2,3,4,6,8", 180],
      ["Masukkan tomat dan buncis", "Masukkan tomat dan buncis, aduk rata.", "5,7", 120],
      ["Bumbui", "Tambahkan kaldu jamur, merica, garam dan gula. Aduk dan koreksi rasa.", "10,11,12,13"],
      ["Masukkan telur", "Masukkan telur, orak-arik hingga matang dan tercampur rata. Hidangkan.", "9", 120],
    ],
    false,
    {
      account: "adekoerniawan_s",
      groups: ["Bumbu halus", "Bahan utama", "Bumbu tambahan"],
      source: "https://www.instagram.com/adekoerniawan_s",
    },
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
