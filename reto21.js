function checkIsAscending(numList) {
   let copyList = numList.slice();
   let isOrdered;
   
   copyList.sort((a, b) => a > b ? 1 : -1);
   
   isOrdered = numList.every(function(val, index) { 
      return val === this[index]; 
   }, copyList);
   
   return isOrdered;
}

const orderedList = [1, 2, 3, 5];
const unorderedList = [1, 5, 2, 3];

console.log("Lista ordenada (true):", checkIsAscending(orderedList));
console.log("Lista desordenada (false):", checkIsAscending(unorderedList));