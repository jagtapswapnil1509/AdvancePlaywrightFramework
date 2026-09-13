import {test , expect} from '@playwright/test'
//https://restful-booker.herokuapp.com/ping

test('Ping Request - Get',async ({request})=>{
    const responsedata = await request.get('/ping');
    console.log(responsedata);
    await expect(responsedata.status()).toBe(201);

});