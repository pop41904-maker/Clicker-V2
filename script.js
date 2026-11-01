import { loadData } from "./moduleSavedStorage.js";

const allButtonUpgradeCard = document.querySelectorAll(".Buy-Button");
const cardsUpgrades = document.querySelectorAll(".Upgrade");
// ___ Upgrade clicks ___ //
const buttonsClickUpgrade = [allButtonUpgradeCard[0], allButtonUpgradeCard[2], allButtonUpgradeCard[4], allButtonUpgradeCard[6]];
const CardsClickUpgrade = [cardsUpgrades[0], cardsUpgrades[2], cardsUpgrades[4], cardsUpgrades[6]];
// ___ Upgrade auto clicks ___ //
const buttonsAutoCoinUpgrade = [allButtonUpgradeCard[1], allButtonUpgradeCard[3], allButtonUpgradeCard[5], allButtonUpgradeCard[7]];
const CardsAutoCoinUpgrade = [cardsUpgrades[1], cardsUpgrades[3], cardsUpgrades[5], cardsUpgrades[7]];
// Other element
const placeForClicks = document.querySelector(".Container-For-Click");
const counterCoin = document.querySelector(".Count-Coin");
const counterAutoCoin = document.querySelector(".Count-Auto-Coin");
const settingsButton = document.querySelector(".Settings");
const settingsPage = document.querySelector(".Settings-Block");
const closedSettingsButton = document.querySelector(".Close-Button");
const elementTheme = document.querySelectorAll(".Status-Text")[0];
const switchTheme = document.querySelectorAll(".Changing-Status")[0];
const buttonSaveData = document.querySelectorAll(".Changing-Status")[1];
const styleLink = document.getElementById("Theme");

let coinPerClick = 1;
let coin = 0; // Balanc
let autoCoinsPerSec = 0;

setInterval(() => {
    coin += autoCoinsPerSec;
    counterCoin.innerHTML = `${coin}<span> Coin</span>`;
    counterAutoCoin.innerHTML = `${autoCoinsPerSec}<span> coin/sec</span>`;
}, 1000);

placeForClicks.addEventListener("click", () => {
    coin += coinPerClick;
    counterCoin.innerHTML = `${coin}<span> Coin</span>`;
});

// Event upgrtade auto click
buttonsAutoCoinUpgrade.forEach((el, index) => {
    buttonsAutoCoinUpgrade[index].addEventListener("click", () => {
        let priceUpgrade = CardsAutoCoinUpgrade[index].querySelector(".Price").textContent.slice(0, -2);
        let intPriceCard = Number(priceUpgrade);
        let counterUpgrade = CardsAutoCoinUpgrade[index].querySelector(".Counter-Upgrade");
        let coinPerSecUpgrade = CardsAutoCoinUpgrade[index].querySelector(".description").textContent;

        if (coin >= intPriceCard) {
            coin -= intPriceCard;
            counterUpgrade.innerHTML = `Lvl ${parseInt(counterUpgrade.textContent.replace(/\D/g, "")) + 1}`;
            autoCoinsPerSec += parseInt(coinPerSecUpgrade);
            counterAutoCoin.innerHTML = `${autoCoinsPerSec}<span> coin/sec</span>`;
        } else {
            alert("Insufficient coins");
        }
    });
});


// Event upgrade click
buttonsClickUpgrade.forEach((el, index) => {
    buttonsClickUpgrade[index].addEventListener("click", () => {
        let priceUpgrade = CardsClickUpgrade[index].querySelector(".Price").textContent.slice(0, -2);
        let intPriceCard = Number(priceUpgrade);
        let counterUpgrade = CardsClickUpgrade[index].querySelector(".Counter-Upgrade");
        let clickPerSecUpgrade = CardsClickUpgrade[index].querySelector(".description");

        if (coin >= intPriceCard) {
            coin -= intPriceCard;
            counterUpgrade.innerHTML = `Lvl ${parseInt(counterUpgrade.textContent.replace(/\D/g, "")) + 1}`;
            coinPerClick += parseInt(clickPerSecUpgrade.textContent.slice(6, clickPerSecUpgrade.textContent.length));
        } else {
            alert("Insufficient coins");
        }
    });
});

settingsButton.addEventListener("click", () => {
    if (settingsPage.hidden) {
        settingsPage.hidden = false;
    } else {
        settingsPage.hidden = true;
    }
});
closedSettingsButton.addEventListener("click", () => {
    settingsPage.hidden = true;
});

// Every 10 sec Saved new data page
// Каждые 10 секунд сохраняем данные страницы
setInterval(() => {
    loadData(coin, coinPerClick, autoCoinsPerSec, CardsClickUpgrade, CardsAutoCoinUpgrade);
}, 10000);


// Event load saved data
document.addEventListener("DOMContentLoaded", () => {
    try {
        const DataLocalStorage = JSON.parse(localStorage.getItem("Data")); 
        
        if (!DataLocalStorage) return;
        coinPerClick = Number(DataLocalStorage.CoinPerClick);
        coin = Number(DataLocalStorage.CoinBalance);
        autoCoinsPerSec = Number(DataLocalStorage.AutoCoinCounter);

        counterCoin.innerHTML = `${coin}<span> Coin</span>`;
        counterAutoCoin.innerHTML = `${autoCoinsPerSec}<span> coin/sec</span>`;
        elementTheme.textContent = DataLocalStorage.Theme;
        const clickUpgradesObj = DataLocalStorage.Upgrades.ClickCoinUpgrade;
        const clickLevels = [clickUpgradesObj.FirstUpgrade, clickUpgradesObj.SecondUpgrade, clickUpgradesObj.ThirdUpgrade, clickUpgradesObj.FourthUpgrade];
        const autoUpgradesObj = DataLocalStorage.Upgrades.AutoUpgradeCards;
        const autoLevels = [autoUpgradesObj.FirstUpgrade, autoUpgradesObj.SecondUpgrade, autoUpgradesObj.ThirdUpgrade, autoUpgradesObj.FourthUpgrade];
        buttonsAutoCoinUpgrade.forEach((el, index) => {
            let counterUpgrade_Click = CardsClickUpgrade[index].querySelector(".Counter-Upgrade");
            let counterUpgrade_Auto = CardsAutoCoinUpgrade[index].querySelector(".Counter-Upgrade");
            counterUpgrade_Click.textContent = `Lvl ${clickLevels[index] || 0}`;
            counterUpgrade_Auto.textContent = `Lvl ${autoLevels[index] || 0}`;
        });
    } catch (error) {
        console.error("JSON error :", error);
        localStorage.clear();
        loadData(coin, coinPerClick, autoCoinsPerSec, CardsClickUpgrade, CardsAutoCoinUpgrade);
    };
});

switchTheme.addEventListener("click", () => {
    if (elementTheme.textContent == "Light") {
        styleLink.href = "darkTheme.css";
        elementTheme.textContent = "Dark";
    } else {
        styleLink.href = "lightTheme.css";
        elementTheme.textContent = "Light"
    }
});

buttonSaveData.addEventListener("click", () => {
    loadData(coin, coinPerClick, autoCoinsPerSec, CardsClickUpgrade, CardsAutoCoinUpgrade);
});