#!/usr/bin/env node
// Imperative
const nums=[1,2,3,4,5]; let sqImp=[]; for(let i=0;i<nums.length;i++) sqImp.push(nums[i]*nums[i]); console.log('Imperative:', sqImp);
// Functional
const sqFun=nums.map(x=>x*x); console.log('Functional:', sqFun);
// OOP
class Rectangle { constructor(w,h){ this.w=w; this.h=h;} area(){return this.w*this.h;} }
const rect=new Rectangle(5,3); console.log(`Area: ${rect.area()}`);
