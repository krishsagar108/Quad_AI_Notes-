"
let unique_array = [... new Set(str.split(""))]
// let toFind = 2;
let count = 0;
const counting = {}
for (let i = 0; i < unique_array.length; i++) {
    for (let index = 0; index < str.length; index++) {
        if (str[index]===unique_array[i]){
            count++
        };
        
    }
    counting[unique_array[i]] = count
    // console.log(`${unique_array[i]} --> ${count} times`);
    count = 0
}
console.log(counting);

