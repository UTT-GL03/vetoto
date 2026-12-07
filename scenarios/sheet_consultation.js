const visit = async (page) => {
    await page.goto("", {waitUntil: "networkidle"},);
    await page.waitForTimeout(1000);
    await page.scrollToEnd();
    await page.waitForNetworkIdle();
    await page.waitForTimeout(1000);
    await page.waitForSelector('div.campaign:nth-of-type(1)');
    await page.scrollToEnd();
    await page.click('div.campaign:nth-of-type(1)');
    await page.waitForTimeout(1000);
    await page.waitForSelector('div.campaign:nth-of-type(1)');
    await page.scrollToEnd();
    await page.click('div.campaign:nth-of-type(1)');
    await page.waitForTimeout(5000);
    await page.waitForSelector('.back-button');
    await page.scrollToEnd();
    await page.click('.back-button');
    await page.waitForTimeout(1000);
    await page.waitForSelector('div.campaign:nth-of-type(2)');
    await page.click('div.campaign:nth-of-type(2)');
    await page.waitForTimeout(5000);
    await page.waitForSelector('.back-button');
    await page.scrollToEnd();
};

module.exports = visit;