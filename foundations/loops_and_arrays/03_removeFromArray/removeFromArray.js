
const removeFromArray = function(array, ...args) {

    return array.filter(function(item) {
        return !args.includes(item);
    });

};

console.log(removeFromArray([1, 2, 3, 4], 3));

console.log(removeFromArray([1, 2, 3, 4], 2, 4));


module.exports = removeFromArray;
