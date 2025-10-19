// QUESTION 1
function counter() {
  let count = 0; // Private variable

  function increment() {
    count++;
  }

  function decrement() {
    count--;
  }

  function getCount() {
    console.log(count);
  }

  return {
    increment,
    decrement,
    getCount,
  };
}

const myCounter = counter();

myCounter.increment();

myCounter.decrement();
myCounter.getCount();

myCounter.increment();
myCounter.increment();
myCounter.getCount();
myCounter.decrement();
myCounter.getCount();

// QUESTION 2

function memoizedFibonacci() {
  let cache = {};

  const fibonacci = (n) => {
    if (n in cache) {
      return cache[n];
    }

    if (n <= 1) {
      return n;
    }

    const result = fibonacci(n - 1) + fibonacci(n - 2);
    cache[n] = result;
    return result;
  };

  return fibonacci;
}

const fib = memoizedFibonacci();

console.log(fib(10));