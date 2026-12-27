// //71
// let a = +prompt("nechta odam bor");
// console.log(Math.ceil(a / 5));

//72
// function boshjoy(a) {
//   for (let i of a) {
//     if (i == " ") {
//       return true;
//       break;
//     } else {
//       continue;
//     }
//   }
//   return false;
// }
// console.log(boshjoy("salomdunyo"));

//73
// function hajm(quti) {
//   return quti.balandlik * quti.eni * quti.uzunlik;
// }
// console.log(hajm((quti = { balandlik: 1, eni: 2, uzunlik: 2 })));

//74
// function sonlar(a, b, arr) {
//   let newarr = [];
//   for (let i of arr) {
//     if (i > a && i < b) {
//       newarr.push(i);
//     }
//   }
//   return newarr;
// }
// console.log(sonlar(2, 9, [1, 2, 3, 4, 5, 6, 7, 8]));

//75
// function turi(arr) {
//   let newarr = [];
//   for (let i of arr) {
//     newarr.push(typeof i);
//   }
//   return newarr;
// }
// console.log(turi([1, 2, 3, "as", false, true]));

//76
// function qaytar(son, soz) {
//   let natija = "";
//   for (let i = 1; i <= son; i++) {
//     natija += soz;
//   }
//   return natija;
// }
// console.log(qaytar(100, "salom"));

//77
// function koplik(str) {
//   if (str.endsWith("lar")) return true;
//   else return false;
// }
// console.log(koplik("salomr"));

//78
// function soz(soz) {
//   let yangisoz = "";
//   yangisoz += soz[0] += soz[soz.length - 1];
//   return yangisoz;
// }

// console.log(soz("salom"));

//79
// function duduq(soz) {
//   let yangisoz = "";
//   yangisoz += soz[0] + soz[1] + "... " + soz[0] + soz[1] + "... " + soz;
//   return yangisoz;
// }

// console.log(duduq("yaxshi"));

//80
// function ahvol(a) {
//   if (a == "happy") return "Today, I am feeling happy";
//   else if (a == "sad") return "Today, I am feeling sad";
//   else return "Today, I am feeling neutral";
// }
// console.log(ahvol("happy"));

//81
// function bogin(soz) {
//   let natija = 0;
//   let unli = "AEIOUaeiou";
//   for (let i of soz) {
//     for (let j of unli) {
//       if (i == j) natija += 1;
//     }
//   }
//   return natija;
// }
// console.log(bogin("assalomu alaykum"));

//82
// function ascii(belgi) {
//   return belgi.charCodeAt(0);
// }

// console.log(ascii("A"));

//83
// function tengmi(soz1, soz2) {
//   if (soz1.toUpperCase() == soz2.toUpperCase()) return true;
//   else return false;
// }
// console.log(tengmi("salom", "Salom"));

//84
// function belgisoni(a) {
//   let i = 0;
//   for (let j in a) {
//     i++;
//   }
//   return i;
// }
// console.log(belgisoni("salom dunyo"));

//85
// function sogayish(a, b, c) {
//   let d = a - b;
//   let natija = Math.ceil(c / d);
//   return natija;
// }
// console.log(sogayish(4000, 2000, 77000));

//86
// function ikkilangan(a, b, c) {
//   a = 2 * a;
//   b = 2 * b;
//   c = 2 * c;
//   return [a, b, c];
// }
// console.log(ikkilangan(1, 2, 3));

//87
// function uzun(arr) {
//   let newarr = [];
//   for (let i of arr) {
//     newarr.push(i.length);
//   }
//   return newarr;
// }
// console.log(uzun(["salom", "dunyo"]));

//88
// function summa(a) {
//   return (a - 3000) / 1000;
// }
// console.log(summa(7000));

//89
// function findd(a) {
//   let d = "Dd";
//   let natija = 0;
//   for (let i of a) {
//     for (let j of d) {
//       if (i == j) natija += 1;
//     }
//   }
//   return natija;
// }

// console.log(findd("Debriswas scatteredallovertheyard."));

//90
// function space(str) {
//   let yangistr = "";
//   for (let i of str) {
//     yangistr += i + " ";
//   }
//   return yangistr;
// }

// console.log(space("salom"));

//91
// function katta(a, b) {
//   for (let i = 1; true; i++) {
//     if (i * b > a) return i * b;
//   }
// }
// console.log(katta(98, 3));

// 92
// function namuna(son) {
//     return son + Math.floor(son / 3);
// }
// console.log(namuna(4));
// console.log(namuna(10));
// console.log(namuna(200));

// // 93
// function namuna(str, son) {
//     let oxiri = str[str.length - 1];
//     let natija = "";

//     for (let i = 0; i < son; i++) {
//         natija += oxiri;
//     }

//     return str.slice(0, str.length - 1) + natija;
// }
// console.log(namuna("Hello", 3));
// console.log(namuna("hey", 6));
// console.log(namuna("excuse me what?", 5));

// // 94
// function namuna(arr) {
//     let summa = 0;

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 5) {
//             summa += arr[i];
//         }
//     }

//     return summa;
// }
// console.log(namuna([1, 5, 20, 30, 4, 9, 18]));
// console.log(namuna([1, 2, 3, 4]));
// console.log(namuna([10, 12, 28, 47, 55, 100]));

// // 95
// function namuna(arr) {
//     let summa = 0;

//     for (let i = 0; i < arr.length; i++) {
//         summa += arr[i];
//     }

//     return summa;
// }
// console.log(namuna([2, 7, 4]));
// console.log(namuna([45, 3, 0]));
// console.log(namuna([-2, 84, 23]));

// // 96
// function namuna(str) {
//     let index = str.lastIndexOf("/");
//     return str.slice(index + 1);
// }
// console.log(namuna("C:/Projects/pil_tests/ascii/edabit.txt"));
// console.log(namuna("C:/Users/johnsmith/Music/Beethoven_5.mp3"));
// console.log(namuna("ffprobe.exe"));

// // 97
// function namuna(arr) {
//     let summa = 0;

//     for (let i = 0; i < arr.length; i++) {
//         summa += arr[i];
//     }

//     return Math.abs(summa);
// }
// console.log(namuna([2, 4, 2, 5]));
// console.log(namuna([-1, -4, -3, -2]));
// console.log(namuna([3, 4, -5, -2]));

// // 98
// function namuna(a, b, c) {
//     if (a + b > c && a + c > b && b + c > a) {
//         return true;
//     } else {
//         return false;
//     }
// }
// console.log(namuna(2, 3, 4));
// console.log(namuna(3, 4, 5));
// console.log(namuna(4, 3, 8));

// // 99
// function namuna(a, b) {
//     let arr = [];

//     for (let i = a + 1; i < b; i++) {
//         arr[arr.length] = i;
//     }

//     return arr;
// }
// console.log(namuna(2, 4));
// console.log(namuna(5, 9));
// console.log(namuna(2, 11));

// // 100
// function namuna(str) {
//     let arr = str.split("*");
//     let tag = arr[0];
//     let son = Number(arr[1]);
//     let natija = "";

//     for (let i = 0; i < son; i++) {
//         natija += "<" + tag + "></" + tag + ">";
//     }

//     return natija;
// }
// console.log(namuna("div*2"));
// console.log(namuna("p*1"));
// console.log(namuna("li*3"));
