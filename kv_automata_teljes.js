// ===== 1. feladat =====
{
  let italKod = "K2";

  switch (italKod) {
    case "K1":
      console.log("Espresso - 450 Ft");
      break;
    case "K2":
      console.log("Cappuccino - 650 Ft");
      break;
    case "T1":
      console.log("Zöld tea - 400 Ft");
      break;
    default:
      console.log("Érvénytelen italkód!");
  }
}

console.log("----------------------------");

// ===== 2. feladat =====
{
  let italKod = "K2";
  let meret = "L";
  let egyenleg = 1000;
  let ar = 0;

  switch (italKod) {
    case "K1":
      console.log("Választott ital: Espresso");
      ar = 450;
      break;
    case "K2":
      console.log("Választott ital: Cappuccino");
      ar = 650;
      break;
    case "T1":
      console.log("Választott ital: Zöld tea");
      ar = 400;
      break;
    default:
      console.log("Érvénytelen italkód!");
  }

  if (ar > 0) {
    switch (meret) {
      case "S":
      case "kicsi":
        break;
      case "M":
      case "kozepes":
        ar += 150;
        break;
      case "L":
      case "nagy":
        ar += 300;
        break;
      default:
        console.log("Ismeretlen méret, alapértelmezett (S) mérettel számolunk.");
    }

    console.log("Fizetendő: " + ar + " Ft");

    if (egyenleg >= ar) {
      egyenleg -= ar;
      console.log("Megmaradt egyenleg: " + egyenleg + " Ft");
    } else {
      console.log("Nincs elég egyenleged!");
      console.log("Hiányzik: " + (ar - egyenleg) + " Ft");
    }
  }
}
