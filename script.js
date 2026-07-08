/*=========================================
    Point Card
    Version 1.2
=========================================*/

// ----------------------------------------
// 設定
// ----------------------------------------

const MAX_POINT = 20;
const STORAGE_KEY = "PointCard";

// ----------------------------------------
// データ
// ----------------------------------------

let point = 0;

// ----------------------------------------
// HTML取得
// ----------------------------------------

const stampArea = document.getElementById("stampArea");
const pointText = document.getElementById("point");
const message = document.getElementById("message");
const updateTime = document.getElementById("updateTime");

const plusBtn = document.getElementById("plusBtn");
const resetBtn = document.getElementById("resetBtn");

// ----------------------------------------
// スタンプ生成
// ----------------------------------------

function createStampArea() {

    stampArea.innerHTML = "";

    for (let i = 0; i < MAX_POINT; i++) {

        const img = document.createElement("img");

        img.className = "stamp";

        img.src = "images/stamp_off.png";

        img.alt = "stamp";

        stampArea.appendChild(img);

    }

}

// ----------------------------------------
// スタンプ更新
// ----------------------------------------

function updateStamps() {

    const stamps = document.querySelectorAll(".stamp");

    stamps.forEach((stamp, index) => {

        if (index < point) {

            stamp.src = "images/stamp_on.png";

        }
        else {

            stamp.src = "images/stamp_off.png";

        }

    });

}

// ----------------------------------------
// メッセージ更新
// ----------------------------------------

function updateMessage() {

    if (point >= MAX_POINT) {

        message.textContent = "🎉 COMPLETE !! 🎉";

    }
    else {

        message.textContent =
            `あと ${MAX_POINT - point} ポイント！`;

    }

}

// ----------------------------------------
// 更新日時
// ----------------------------------------

function updateTimeDisplay() {

    const now = new Date();

    updateTime.textContent =
        "最終更新 : " + now.toLocaleString("ja-JP");

}

// ----------------------------------------
// 保存
// ----------------------------------------

function saveData() {

    localStorage.setItem(STORAGE_KEY, point);

}

// ----------------------------------------
// 読込
// ----------------------------------------

function loadData() {

    const data = localStorage.getItem(STORAGE_KEY);

    if (data !== null) {

        point = Number(data);

    }

}

// ----------------------------------------
// 画面更新
// ----------------------------------------

function updateDisplay() {

    pointText.textContent = point;

    updateStamps();

    updateMessage();

    updateTimeDisplay();

    saveData();

}

// ----------------------------------------
// +1
// ----------------------------------------

plusBtn.addEventListener("click", () => {

    if (point < MAX_POINT) {

        point++;

        updateDisplay();

    }

});

// ----------------------------------------
// RESET
// ----------------------------------------

resetBtn.addEventListener("click", () => {

    if (confirm("ポイントをリセットしますか？")) {

        point = 0;

        updateDisplay();

    }

});

// ----------------------------------------
// 初期化
// ----------------------------------------

loadData();

createStampArea();

updateDisplay();