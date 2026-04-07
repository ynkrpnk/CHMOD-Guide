const num = prompt("Enter number");

if (num === null) {
  console.log("Некоректне введення значення");
} else {
  num = num.trim();

  switch (num) {
    case "0":
      console.log("Режим доступа: ---");
      break;
    case "1":
      console.log("Режим доступа: --x");
      break;
    case "2":
      console.log("Режим доступа: -w-");
      break;
    case "3":
      console.log("Режим доступа: -wx");
      break;
    case "4":
      console.log("Режим доступа: r--");
      break;
    case "5":
      console.log("Режим доступа: r-x");
      break;
    case "6":
      console.log("Режим доступа: rw-");
      break;
    case "7":
      console.log("Режим доступа: rwx");
      break;

    default:
      console.log("Некоректне введення значення");
  }
}
