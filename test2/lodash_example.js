#!/usr/bin/env node
const _ = require('lodash');
const nums=[5,2,9,1,7]; console.log(`Nums: ${nums}`);
console.log(`Min: ${_.min(nums)}`); console.log(`Max: ${_.max(nums)}`);
console.log(`Shuffled: ${_.shuffle(nums)}`);
console.log(`Sorted Asc: ${_.sortBy(nums)}`);
console.log(`Sorted Desc: ${_.sortBy(nums).reverse()}`);
