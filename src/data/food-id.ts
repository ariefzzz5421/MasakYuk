const icons: Record<string, string> = {
  Telur: "telur",
  Taoge: "taoge",
  Desaku: "desaku",
  Ladaku: "ladaku",
  Garam: "garam",
  Minyak: "minyak",
  "Bawang prei": "prei",
  Kangkung: "kangkung",
  Mie: "mie",
  Kol: "kol",
  "Bawang putih": "putih",
  Kecap: "kecap",
  Ayam: "ayam",
  Air: "air",
  Kunyit: "kunyit",
  Ketumbar: "ketumbar",
  Cabai: "cabai",
  Nasi: "nasi",
  "Daun bawang": "daun",
  Tempe: "tempe",
  "Bawang merah": "merah",
  Tepung: "tepung",
  Wortel: "wortel",
  Tomat: "tomat",
  Terasi: "terasi",
  Gula: "gula",
  Bayam: "bayam",
  Jagung: "jagung",
  Kentang: "kentang",
  Seledri: "seledri",
  "Bawang goreng": "goreng",
  Merica: "merica",
};
export function foodId(name: string) {
  return (
    icons[name.split(" ").slice(0, 2).join(" ")] || icons[name.split(" ")[0]]
  );
}
