const p1 = Promise.resolve('10 res')
const p2 = Promise.reject('10 err')
const p3 = Promise.resolve('10 2nd res')

Promise.all([p1, p2, p3]).then(console.log).catch(console.log)


const p11 = Promise.resolve('10 res')
const p22 = Promise.reject('10 err')
const p33 = Promise.resolve('10 2nd res')

Promise.allSettled([p11, p22, p33]).then(console.log).catch(console.log)