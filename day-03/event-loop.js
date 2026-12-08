console.log('1: sinxron');
setTimeout(() => console.log('2: setTimeout 0'), 0);
Promise.resolve().then(() => console.log('3: promise'));
process.nextTick(() => console.log('4: nextTick'));
console.log('5:  sinxron');

// Taxmin: 1, 5, 4, 3, 2
// Sinxron kod darrov ishlaydi chunki u oddiy chaqiruvlar ketma-ketligi (call stack) ichida bajariladi,
// process.nextTick Node'ga xos maxsus navbat, sinxron kod tugashi bilan boshqa hamma narsadan oldin ishlaydi.
// Promise .then mikro-navbatga tushadi. U nextTick dan keyin, lekin keyingi event loop bosqichidan oldin ishlaydi.
// setTimeout esa 0 ms bo'lsa ham alohida navbatga (macrotask) tushadi va keyingi bosqichda ishlaydi.