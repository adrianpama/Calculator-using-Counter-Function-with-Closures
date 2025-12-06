function createCalculator(initialValue = 0) {
    let value = initialValue; 

    return {
        add: function(num) {
            value += num;
            return value;
        },
        subtract: function(num) {
            value -= num;
            return value;
        },
        multiply: function(num) {
            value *= num;
            return value;
        },
        divide: function(num) {
            if (num === 0) {
                console.log("Cannot divide by zero!");
                return value;
            }
            value /= num;
            return value;
        },
        reset: function() {
            value = 0;
            return value;
        },
        getValue: function() {
            return value;
        }
    };
}

const calc = createCalculator(10); // starting value 10

console.log(calc.add(5));      // 15
console.log(calc.subtract(3)); // 12
console.log(calc.multiply(2)); // 24
console.log(calc.divide(4));   // 6
console.log(calc.reset());     // 0
console.log(calc.getValue());  // 0
