import assert from 'node:assert/strict';
import test from 'node:test';
import {checkoutAvailable,planOffers} from '../lib/plan-offers.mjs';
const site={name:'PdfSolution',url:'https://pdfsolutiobtools.com'};
const plans={monthly:{price:7,label:'Monthly'},yearly:{price:48,label:'Yearly'}};
for(const method of ['stripe','paypal','manual','disabled','unknown']){
  test('Public plan offers with checkout '+method,()=>{
    const methods=method==='unknown'?null:{stripe:false,paypal:false,manual:false,manualLabel:'Transfer',[method]:true};
    const enabled=['stripe','paypal','manual'].includes(method);
    assert.equal(checkoutAvailable(methods),enabled);
    const offers=planOffers(site,plans,'USD',methods);
    assert.deepEqual(offers.map(o=>o.price),['7','48']);
    for(const offer of offers){
      assert.equal(offer.availability,'https://schema.org/'+(enabled?'InStock':'OutOfStock'));
      assert.equal(offer.url,site.url+'/pricing/');
      assert.equal(offer.priceCurrency,'USD');
    }
  });
}
