const{test,expect}=require('@playwright/test');
test('Open MSN Website',async({page})=>{
    //step 1: Open MSN Website
    await page.goto('https://www.msn.com/en-in/play/games/moto-x3m/cg-9pfc45g1xhp7?ocid=cgpwa&cgfrom=cg_landing_home_jumpbackin&cvid=6b1a494b17604a5a9397cd1ef0fa4102&ei=16&cvpid=9648e1104f7d4d66b442a4594d2d4b15');
    //step 2: Check the page title
    await expect(page).toHaveTitle(/MSN/);
    //step 3: Display success message
    console.log('Test Passed: MSN opened successfully');
    //step 4: Pause execution to view the browser
    await page.pause();
});
