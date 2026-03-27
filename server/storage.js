const Store = require('electron-store');
const store = new Store();

store.set('12', '34');
console.log(store.get('12')); 