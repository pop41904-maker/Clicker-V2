// Cards upgrade clicks
export class clickCoinUpgrade {
    constructor(FirstUpgrade, SecondUpgrade, ThirdUpgrade, FourthUpgrade) {
        this.FirstUpgrade = FirstUpgrade;
        this.SecondUpgrade = SecondUpgrade;
        this.ThirdUpgrade = ThirdUpgrade;
        this.FourthUpgrade = FourthUpgrade;
    }
}

// Card upgrade auto coin
export class autoCoinUpgrade {
    constructor(FirstUpgrade, SecondUpgrade, ThirdUpgrade, FourthUpgrade){
        this.FirstUpgrade = FirstUpgrade;
        this.SecondUpgrade = SecondUpgrade;
        this.ThirdUpgrade = ThirdUpgrade;
        this.FourthUpgrade = FourthUpgrade;
    }
}

// Cards upgrade
export class cardsUpgrade {
    /**
     * @param {clickCoinUpgrade} ClickCoinUpgrade
     * @param {autoCoinUpgrade} AutoUpgradeCards
    */
    constructor(AutoUpgradeCards, ClickCoinUpgrade) {
        this.AutoUpgradeCards = AutoUpgradeCards;
        this.ClickCoinUpgrade = ClickCoinUpgrade;
    }
}

// Class for Saved datas
export class dataPage {
    /**
     * @param {number} CoinBalance
     * @param {number} CoinPerClick
     * @param {number} AutoCoinCounter
     * @param {cardsUpgrade} CardsUpgrade
     * @param {string} Language
     * @param {string} Theme
     */
    constructor(CoinBalance, CoinPerClick, AutoCoinCounter, CardsUpgrade, Language, Theme) {
        this.CoinBalance = CoinBalance;
        this.CoinPerClick = CoinPerClick;
        this.AutoCoinCounter = AutoCoinCounter;
        this.Upgrades = CardsUpgrade;
        this.Language = Language;
        this.Theme = Theme;
    }
}

/** 
 * @param {cardsUpgrade} cardsUpgrades
*/
export function savedDataInLocalStorage(balanceUser, coinPerClick, coinPerSeconds, cardsUpgrades, Language, Theme) {
    const objectDataPage = new dataPage(balanceUser, coinPerClick, coinPerSeconds, cardsUpgrades, Language, Theme);
    let jsonData = JSON.stringify(objectDataPage);
    localStorage.setItem("Data", jsonData);
}

// Function fast saved data page
export function loadData(coin, coinPerClick, autoCoinsPerSec, CardsClickUpgrade, CardsAutoCoinUpgrade) {
    const balanceUser = coin;
    const counterCoinPerClick = coinPerClick;
    const counterCoinPerSecond = autoCoinsPerSec
    const clickLevels = [];
    for (let index = 0; index < CardsClickUpgrade.length; index++) {
        let counterUpgrade = CardsClickUpgrade[index].querySelector(".Counter-Upgrade");
        let cardLevel = parseInt(counterUpgrade.textContent.replace(/\D/g, ""), 10) || 0;
        clickLevels.push(cardLevel);
    }

    const autoLevels = [];
    for (let index = 0; index < CardsAutoCoinUpgrade.length; index++) {
        let counterUpgrade = CardsAutoCoinUpgrade[index].querySelector(".Counter-Upgrade");
        let cardLevel = parseInt(counterUpgrade.textContent.replace(/\D/g, ""), 10) || 0;
        autoLevels.push(cardLevel);
    }
    const themePage = document.querySelectorAll(".Status-Text")[0]?.textContent || "Light";
    const languagePage = "ru";
    const clickUpgradeObject = new clickCoinUpgrade(clickLevels[0], clickLevels[1], clickLevels[2], clickLevels[3]);
    const autoUpgradeObject = new autoCoinUpgrade(autoLevels[0], autoLevels[1], autoLevels[2], autoLevels[3]);
    const finalCardsUpgrade = new cardsUpgrade(autoUpgradeObject, clickUpgradeObject);
    savedDataInLocalStorage(balanceUser, counterCoinPerClick, counterCoinPerSecond, finalCardsUpgrade, languagePage, themePage);
};