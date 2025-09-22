//https://www.youtube.com/watch?v=yoktXmzys4I
//validate API calls using wdio-intercept-service in webdriver IO. UI Automation

describe('Interceptor Test demo', async() => {
    

    it('Should be able to capture suggestion', async() => {
        
        await browser.url("https://www.google.com")
        await browser.setupInterceptor();

        const element = await $('#twotabsearchtextbutton')
        await element.setValue('Mobile');
        browser.pause(3000)

        //assertion
        await browser.expectRequest('GET','/api/2017/suggestions', 200)

        // get the response from Network request
         let searchSuggestions = await browser.getRequest('GET','https://completion.amazon.in/api/2017/suggestions');

         console.log(`Search suggestion: ${searchSuggestions}`);

         console.log('Response Headers: '+ searchSuggestions[3].response.headers);
         console.log('Response body: '+ searchSuggestions[3].response.body);
         
    });
});