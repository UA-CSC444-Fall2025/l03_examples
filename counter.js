
function counter() { 
  var n = 0;  //calling context
  return function() { 
    n++; 
    return n;  
  }
}

let my_ct = counter()
let my_ct2 = counter()

my_ct() // returns 1
my_ct() // returns 2
my_ct() // returns 3
my_ct() // returns 4

//my_ct2 has not been incremented

my_ct2() // returns 1, not 5!
