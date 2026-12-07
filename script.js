const button = document.getElementById("changeButton");

const status = document.getElementById("status");

button.addEventListener("click", function() {

    if (status.textContent === "学習中") {
        status.textContent = "基礎学習済み";
    } else {
        status.textContent = "学習中";
    }

});


const stockButton = document.getElementById("checkStock");
const name = document.getElementById("stockName");
const price = document.getElementById("stockPrice");
const result = document.getElementById("result");

stockButton.addEventListener("click", function() {

    const stockName = name.value.trim();
    const stockPrice = Number(price.value);

    // 銘柄名が空欄の場合
    if (stockName === "") {
        result.textContent = "銘柄名を入力してください。";
        return;
    }

    // 株価が空欄または0以下の場合
    if (price.value === "" || stockPrice <= 0) {
        result.textContent = "正しい株価を入力してください。";
        return;
    }

    // 正常な場合
    result.textContent = stockName + "の株価は" + stockPrice + "円です。";

});


const calculateButton = document.getElementById("calculateButton");
const investmentPrice = document.getElementById("investmentPrice");
const stockQuantity = document.getElementById("stockQuantity");
const investmentResult = document.getElementById("investmentResult");

calculateButton.addEventListener("click", function() {

    const price = Number(investmentPrice.value);
    const quantity = Number(stockQuantity.value);

    // 株価が空欄または0以下の場合
    if (investmentPrice.value === "" || price <= 0) {
        investmentResult.textContent = "正しい株価を入力してください。";
        return;
    }

    // 保有株数が空欄または0以下の場合
    if (stockQuantity.value === "" || quantity <= 0) {
        investmentResult.textContent = "正しい保有株数を入力してください。";
        return;
    }

    // 正常な場合
    const investment = price * quantity;

    investmentResult.textContent =
        "投資金額は" + investment.toLocaleString("ja-JP") + "円です。";

});


const analyzeButton = document.getElementById("analyzeButton");

const companyName = document.getElementById("companyName");
const marketCap = document.getElementById("marketCap");
const floatRatio = document.getElementById("floatRatio");
const averageTradingValue = document.getElementById("averageTradingValue");

const analysisResult = document.getElementById("analysisResult");


analyzeButton.addEventListener("click", function() {

    const name = companyName.value.trim();
    const cap = Number(marketCap.value);
    const ratio = Number(floatRatio.value);
    const trading = Number(averageTradingValue.value);

    // ① 企業名のチェック
    if (name === "") {
        analysisResult.textContent = "企業名を入力してください。";
        return;
    }

    // ② 時価総額のチェック
    if (marketCap.value === "" || cap <= 0) {
        analysisResult.textContent = "正しい時価総額を入力してください。";
        return;
    }

    // ③ 浮動株比率のチェック
    if (floatRatio.value === "" || ratio <= 0 || ratio > 100) {
        analysisResult.textContent = "浮動株比率は0より大きく100以下で入力してください。";
        return;
    }

    // ④ 平均売買代金のチェック
    if (averageTradingValue.value === "" || trading <= 0) {
        analysisResult.textContent = "正しい平均売買代金を入力してください。";
        return;
    }

    // ⑤ 浮動株調整時価総額を計算
    const floatMarketCap = cap * ratio / 100;

    // 企業規模を判定する
    let companySize = "";

    if (floatMarketCap >= 10000) {
        companySize = "大型株相当";
    } else if (floatMarketCap >= 1000) {
        companySize = "中型株相当";
    } else {
        companySize = "小型株相当";
    }

    // 流動性を判定する
    let liquidity = "";

    if (trading >= 100) {
        liquidity = "高い";
    } else if (trading >= 10) {
        liquidity = "普通";
    } else {
        liquidity = "低い";
    }

    // 総合評価を判定する
    let classification = "";

    if (floatMarketCap >= 10000 && trading >= 100) {
        classification = "大型・高流動性";
    } else if (floatMarketCap >= 10000 && trading < 100) {
        classification = "大型・低流動性";
    } else if (floatMarketCap < 10000 && trading >= 100) {
        classification = "中小型・高流動性";
    } else {
        classification = "中小型・低流動性";
    }

    // 分析結果を表示する
    analysisResult.textContent =
        name + "は" + companySize
        + "です。浮動株調整時価総額は"
        + floatMarketCap + "億円、流動性は"
        + liquidity
        + "です。総合評価は"
        + classification + "です。";

});


