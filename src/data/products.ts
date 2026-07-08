import craftImg from "@/assets/craft-hands.jpg";
import mahadevImg from "@/assets/products/mahadev.jpg";
import mahadevScriptImg from "@/assets/products/mahadev-script.jpg";
import sanwariyaImg from "@/assets/products/sanwariya-seth.jpg";
import lionIp17Img from "@/assets/products/lion-ip17.jpg";
import lionProMaxImg from "@/assets/products/lion-ip17promax.jpg";
import elephantS26Img from "@/assets/products/elephant-s26.jpg";
import elephantClassicImg from "@/assets/products/elephant-classic.jpg";
import monogramAImg from "@/assets/products/monogram-a.jpg";
import monogramPImg from "@/assets/products/monogram-p.jpg";
import monogramRImg from "@/assets/products/monogram-r.jpg";
import embroideryProMaxImg from "@/assets/products/embroidery-ip17promax.jpg";
import embroideryIp17Img from "@/assets/products/embroidery-ip17.jpg";

export type Category = "Deities" | "Spirit Animals" | "Monograms" | "Embroidery";

export type Product = {
  id: string;
  name: string;
  device: string;
  category: Category;
  price: string;
  img: string;
  blurb: string;
};

export const products: Product[] = [
  { id: "AS-01", name: "Mahadev", device: "iPhone 17 Pro Max", category: "Deities", price: "₹32,000", img: mahadevImg, blurb: "The trishul and damaru, chased in high relief on 925 silver." },
  { id: "AS-02", name: "महादेव — Script", device: "iPhone 17 Pro Max", category: "Deities", price: "₹28,500", img: mahadevScriptImg, blurb: "Devanagari script of Mahadev, hand-cut in sterling silver." },
  { id: "AS-03", name: "Sanwariya Seth", device: "iPhone 17 Pro Max", category: "Deities", price: "₹29,800", img: sanwariyaImg, blurb: "A devotion to the Krishna of Mewar, rendered in silver script." },
  { id: "AS-04", name: "Lion — Roar Edition", device: "iPhone 17", category: "Spirit Animals", price: "₹26,400", img: lionIp17Img, blurb: "The Asiatic lion — mane repoussé by hand on the back plate." },
  { id: "AS-05", name: "Lion — Pro Edition", device: "iPhone 17 Pro Max", category: "Spirit Animals", price: "₹31,200", img: lionProMaxImg, blurb: "A larger canvas, deeper chasing. The apex piece in the series." },
  { id: "AS-06", name: "Elephant — Regal", device: "Galaxy S26", category: "Spirit Animals", price: "₹27,600", img: elephantS26Img, blurb: "The elephant, caparisoned in silver — Mughal-era motifs, modern format." },
  { id: "AS-07", name: "Elephant — Classic", device: "iPhone 17 Pro Max", category: "Spirit Animals", price: "₹28,400", img: elephantClassicImg, blurb: "A single elephant in stride, framed by a filigree border." },
  { id: "AS-08", name: "Monogram — A", device: "iPhone 17 Pro Max", category: "Monograms", price: "₹22,000", img: monogramAImg, blurb: "A single silver letter, hand-set. Yours or someone's you love." },
  { id: "AS-09", name: "Monogram — P", device: "iPhone 17 Pro Max", category: "Monograms", price: "₹22,000", img: monogramPImg, blurb: "Serif letterform, softened edges, mirror-polished silver." },
  { id: "AS-10", name: "Monogram — R", device: "iPhone 17 Pro Max", category: "Monograms", price: "₹22,000", img: monogramRImg, blurb: "The curl of an R, drawn from a nineteenth-century plate." },
  { id: "AS-11", name: "Embroidery — Pro Max", device: "iPhone 17 Pro Max", category: "Embroidery", price: "₹24,800", img: embroideryProMaxImg, blurb: "A field of chased paisleys — like zardozi, but in sterling silver." },
  { id: "AS-12", name: "Embroidery — iPhone 17", device: "iPhone 17", category: "Embroidery", price: "₹23,400", img: embroideryIp17Img, blurb: "Small format, same density of pattern. A quiet flex." },
];
