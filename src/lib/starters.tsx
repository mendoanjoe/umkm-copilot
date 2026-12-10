export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const APP_LOGO = `${BASE_PATH}/umkm-logo.svg`;

export const STARTERS = [
  {
    displayText: "Naikin penjualan kopi di Instagram",
    prompt: "Gimana cara naikin penjualan kopi saya di Instagram?",
  },
  { displayText: "Hitung harga jual kopi susu", prompt: "Bantu hitung harga jual kopi susu saya" },
  {
    displayText: "Mulai catat keuangan warung",
    prompt: "Gimana cara mulai catat keuangan warung saya?",
  },
];
