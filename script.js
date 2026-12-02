let scores = [
  {
    scoreName: "scoreMain",
    scoreSave: 0,
    scoreMultiplier: 1,
  },
];

const displays = [
  {
    displayName: "scoreDisplay",
    displayId: document.getElementById("scoreDisplay"),
  },
  {
    displayName: "tenguenarioDisplay",
    displayId: document.getElementById("tenguenarioDisplay"),
  },
];

const btns = [
  {
    btnName: "principalBtn",
    id: document.getElementById("principalBtn"),
  },
];

let shopBtns = [
  {
    shopBtnName: "btn1",
    cost: 25,
    multiplier: 2,
    id: document.querySelectorAll(".shopBtn"),
  },
];

function searchName(lista, nombre) {
  return lista.find(
    (item) =>
      item.scoreName === nombre ||
      item.displayName === nombre ||
      item.btnName === nombre ||
      item.shopBtnName === nombre,
  );
}

const btnPrincipal = searchName(btns, "principalBtn");

btnPrincipal.id.addEventListener("click", () => {
  let score = searchName(scores, "scoreMain");
  let display = searchName(displays, "scoreDisplay");

  score.scoreSave += score.scoreMultiplier;
  display.displayId.textContent = score.scoreSave;
});

shopBtns[0].id.addEventListener("click", () => {
  let shopIden = searchName(shopBtns, shopBtnName);
  let display = searchName(displays, "scoreDisplay");
  if (shopIden === btn1) {
    scores[0].scoreMultiplier += shopBtns[shopIden].multiplier;
    scores[0].scoreSave -= shopBtns[shopIden].cost;
    display.displayId.textContent = scores[0].scoreSave;
  }
});
