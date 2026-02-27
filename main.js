import Pocketbase from 'pocketbase';

console.log('Testing Pocketbase Connection');

const pb = new Pocketbase('https://pocketbase.astrylcloud.it');

const resultList = await pb.collection('posts').getFullList();
console.log(resultList);