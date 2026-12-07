const visit = async (page) => {
    await page.goto("/", {waitUntil: "networkidle"},);
    await page.waitForTimeout(500);
    await page.scrollToEnd();
    await page.waitForNetworkIdle();
    await page.waitForTimeout(500);
    await page.waitForSelector('div.campaign:nth-of-type(1)');
    await page.scrollToEnd();
};

module.exports = visit;