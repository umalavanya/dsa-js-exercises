//----------------------------------------------------------------------------------------------
//-------------------------- Classes in JavaScript ----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Classes =========================================

// A class is a BLUEPRINT for creating objects — it bundles data (fields) and behavior (methods)
// Classes in JS are SYNTACTIC SUGAR over prototype-based inheritance
// Under the hood: classes still use PROTOTYPES — there is no classical inheritance in JS
// A class is a special kind of FUNCTION (typeof MyClass === "function")
// Classes are NOT hoisted like function declarations (they are in the temporal dead zone)
// Class bodies are always in STRICT MODE
// Classes must be called with `new` (calling without `new` throws TypeError)
// Classes are first-class values: can be passed, returned, assigned to variables

//---------------- Class Declaration vs Class Expression -----------------
// 1. Class DECLARATION — not hoisted (TDZ), must be defined before use
class Animal {
  constructor(name) {
    this.name = name ;
  }
  speak() {
    return `${this.name} makes a sound` ;
  }
}

// 2. Class EXPRESSION — assigned to a variable, can be anonymous or named
const Dog = class {
  constructor(name) { this.name = name ; }
  bark() { return `${this.name} barks` ; }
} ;

// Named class expression — the name is only visible inside the class body
const Cat = class CatClass {
  static whoAmI() { return CatClass.name ; } // "CatClass"
} ;

//---------------- Basic Class Structure -----------------
class Person {
  // 1. FIELDS (class fields) — instance properties declared at class level
  // These are initialized per-instance in the constructor (or before it)
  species = "Homo sapiens" ;      // public instance field
  #secret = "hidden" ;            // private instance field (ES2022)

  // 2. STATIC FIELDS — belong to the class, not instances
  static count = 0 ;
  static #privateStatic = "hidden static" ;

  // 3. CONSTRUCTOR — runs when `new` is called
  constructor(name, age) {
    this.name = name ;            // public instance property
    this.age = age ;
    Person.count++ ;              // increment static counter
  }

  // 4. INSTANCE METHODS — on the prototype, shared by all instances
  greet() {
    return `Hi, I'm ${this.name}, ${this.age} years old` ;
  }

  // 5. GETTERS and SETTERS — computed properties
  get info() {
    return `${this.name} (${this.age})` ;
  }

  set age(value) {
    if (value < 0) throw new RangeError("Age cannot be negative") ;
    this._age = value ;
  }

  get age() {
    return this._age ;
  }

  // 6. STATIC METHODS — called on the class, not instances
  static create(name, age) {
    return new Person(name, age) ;
  }

  // 7. PRIVATE METHODS — only accessible inside the class (ES2022)
  #validate() {
    return this.name.length > 0 ;
  }

  // 8. PRIVATE GETTER/SETTER
  get #privateInfo() {
    return this.#secret ;
  }

  // 9. Public method that uses private method
  isValid() {
    return this.#validate() ;
  }
}

// Usage
const p = new Person("Alice", 30) ;
console.log(p.greet()) ;        // "Hi, I'm Alice, 30 years old"
console.log(p.info) ;           // "Alice (30)" — getter
console.log(Person.count) ;     // 1 — static field
console.log(p.species) ;        // "Homo sapiens"
console.log(p.#secret) ;        // SyntaxError — private field not accessible outside
console.log(p.isValid()) ;      // true

//---------------- Constructor -----------------
// The constructor is a special method called by `new`
// 1. Creates a new empty object
// 2. Sets the prototype to Class.prototype
// 3. Runs the constructor body with `this` bound to the new object
// 4. Returns `this` (unless the constructor explicitly returns an object)

class Point {
  constructor(x = 0, y = 0) {     // default parameters work
    this.x = x ;
    this.y = y ;
  }
  toString() {
    return `(${this.x}, ${this.y})` ;
  }
}
const pt = new Point(3, 4) ;
console.log(pt.toString()) ;      // "(3, 4)"
console.log(new Point()) ;        // Point { x: 0, y: 0 }

// What `new` does under the hood (conceptual):
// function New(Class, ...args) {
//   const obj = Object.create(Class.prototype) ;
//   const result = Class.apply(obj, args) ;
//   return (result && typeof result === "object") ? result : obj ;
// }

// Calling without `new` throws:
// Point(1, 2) ;  // TypeError: Class constructor Point cannot be invoked without 'new'

//---------------- Instance Fields (Class Fields) -----------------
// Declared directly in the class body — initialized per instance
// Can use `this` in field initializers? No — but they run in constructor order after super()

class Counter {
  count = 0 ;                     // public field
  history = [] ;                  // each instance gets its own array (not shared!)
  #id = Math.random() ;           // private field

  increment() {
    this.count++ ;
    this.history.push(this.count) ;
    return this.count ;
  }
}
const c1 = new Counter() ;
const c2 = new Counter() ;
c1.increment() ;
console.log(c1.count, c2.count) ; // 1 0 — independent instances
console.log(c1.history, c2.history) ; // [1] []

//---------------- Static Members -----------------
// Belong to the CLASS itself, not instances
// Accessed via `ClassName.member`, NOT `instance.member`

class MathUtils {
  static PI = 3.14159 ;
  static #hidden = "private static" ;

  static square(x) {
    return x * x ;
  }

  static getArea(radius) {
    return this.PI * radius * radius ;
  }
}
console.log(MathUtils.PI) ;             // 3.14159
console.log(MathUtils.square(5)) ;      // 25
console.log(MathUtils.getArea(2)) ;     // 12.56636
console.log(new MathUtils().PI) ;       // undefined — static not on instances

// Static initialization blocks (ES2022) — run once when the class is defined
class Config {
  static settings ;
  static {
    // complex initialization logic allowed here
    Config.settings = { debug: true, version: "1.0" } ;
  }
}
console.log(Config.settings) ;          // { debug: true, version: "1.0" }

//---------------- Getters and Setters -----------------
// Computed properties — accessed like regular properties, but backed by functions
// Useful for validation, derived values, and encapsulation

class Temperature {
  constructor(celsius = 0) {
    this._celsius = celsius ;
  }

  get celsius() {
    return this._celsius ;
  }

  set celsius(value) {
    if (value < -273.15) throw new RangeError("Below absolute zero!") ;
    this._celsius = value ;
  }

  get fahrenheit() {
    return this._celsius * 9 / 5 + 32 ;  // derived — no storage needed
  }

  set fahrenheit(value) {
    this.celsius = (value - 32) * 5 / 9 ; // delegates to celsius setter
  }
}

const temp = new Temperature(25) ;
console.log(temp.celsius) ;       // 25
console.log(temp.fahrenheit) ;    // 77
temp.fahrenheit = 100 ;
console.log(temp.celsius) ;       // 37.777...
temp.celsius = -300 ;             // RangeError: Below absolute zero!

//---------------- Inheritance with `extends` -----------------
// A class can extend another class — inherits all public/protected members
// `super` refers to the parent class

class Animal {
  constructor(name) {
    this.name = name ;
  }
  speak() {
    return `${this.name} makes a sound` ;
  }
  static kingdom() {
    return "Animalia" ;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name) ;                   // MUST call super() before using `this`
    this.breed = breed ;
  }

  speak() {
    return `${super.speak()} — specifically, ${this.name} barks!` ; // call parent method
  }

  fetch() {
    return `${this.name} fetches the ball` ;
  }

  static kingdom() {
    return `${super.kingdom()} → Canidae` ; // call parent static method
  }
}

const dog = new Dog("Rex", "Labrador") ;
console.log(dog.speak()) ;           // "Rex makes a sound — specifically, Rex barks!"
console.log(dog.fetch()) ;           // "Rex fetches the ball"
console.log(Dog.kingdom()) ;         // "Animalia → Canidae"
console.log(dog instanceof Dog) ;    // true
console.log(dog instanceof Animal) ; // true

//---------------- `super` Rules -----------------
// 1. In a derived class constructor, `super()` MUST be called BEFORE using `this`
// 2. If you don't call `super()` explicitly, JS calls it automatically with no args
// 3. `super.method()` calls the parent's method
// 4. `super.field` accesses parent's field (rare; usually access via this)
// 5. `super()` can only be called once in a constructor
// 6. In a derived class, calling `super()` after using `this` throws ReferenceError

class Base {
  constructor(x) {
    this.x = x ;
  }
  hello() {
    return "base hello" ;
  }
}

class Derived extends Base {
  constructor(x, y) {
    // this.y = y ;  // ❌ ReferenceError — must call super first
    super(x) ;        // ✅ first
    this.y = y ;
  }
  hello() {
    return `${super.hello()} + derived hello` ;
  }
}

//---------------- Method Overriding -----------------
// A subclass can define a method with the same name as the parent — it overrides
// Use `super.method()` to call the parent's version

class Shape {
  constructor(name) {
    this.name = name ;
  }
  area() {
    return 0 ;
  }
  describe() {
    return `${this.name} has area ${this.area()}` ;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle") ;
    this.radius = radius ;
  }
  area() {
    return Math.PI * this.radius ** 2 ;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super("Rectangle") ;
    this.width = width ;
    this.height = height ;
  }
  area() {
    return this.width * this.height ;
  }
}

const circle = new Circle(5) ;
const rect = new Rectangle(4, 6) ;
console.log(circle.describe()) ;  // "Circle has area 78.539..."
console.log(rect.describe()) ;    // "Rectangle has area 24"

//---------------- Private Members (ES2022) -----------------
// `#name` — truly private, enforced by the language, not convention
// 1. Private fields, methods, getters, setters, and static private members
// 2. Accessible ONLY inside the class body
// 3. NOT accessible from subclasses (unlike `protected` in other languages)
// 4. Enforced at parse time — accessing from outside is a SyntaxError

class BankAccount {
  #balance = 0 ;
  #transactions = [] ;

  constructor(owner) {
    this.owner = owner ;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError("Deposit must be positive") ;
    this.#balance += amount ;
    this.#transactions.push({ type: "deposit", amount }) ;
    return this ;
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds") ;
    this.#balance -= amount ;
    this.#transactions.push({ type: "withdraw", amount }) ;
    return this ;
  }

  get balance() {
    return this.#balance ;
  }

  #getTransactionCount() {
    return this.#transactions.length ;
  }

  get summary() {
    return `${this.owner}: ${this.#balance} (${this.#getTransactionCount()} transactions)` ;
  }
}

const account = new BankAccount("Alice") ;
account.deposit(100).withdraw(30) ;
console.log(account.balance) ;     // 70
console.log(account.summary) ;     // "Alice: 70 (2 transactions)"
// account.#balance ;              // SyntaxError

//---------------- `instanceof` and Prototype Chain -----------------
// Classes use the prototype chain — instances inherit from Class.prototype
// `instanceof` checks the entire prototype chain

class A {}
class B extends A {}
class C extends B {}

const c = new C() ;
console.log(c instanceof C) ;    // true
console.log(c instanceof B) ;    // true
console.log(c instanceof A) ;    // true
console.log(c instanceof Object) ; // true

// Checking direct class:
console.log(Object.getPrototypeOf(c) === C.prototype) ; // true
console.log(c.constructor === C) ;                       // true
console.log(c.constructor.name) ;                        // "C"

//---------------- Static Class Inheritance -----------------
// Static members are also inherited via the prototype chain

class Parent {
  static greet() {
    return "Hello from Parent" ;
  }
}
class Child extends Parent {}
class Grandchild extends Child {}

console.log(Child.greet()) ;       // "Hello from Parent"
console.log(Grandchild.greet()) ;  // "Hello from Parent"
console.log(Grandchild.greet === Parent.greet) ; // true

//---------------- Abstract Classes (emulated) -----------------
// JS has NO built-in abstract classes — emulate with constructor checks
// Common pattern: throw in base class if called directly

class AbstractShape {
  constructor() {
    if (new.target === AbstractShape) {
      throw new TypeError("Cannot instantiate abstract class") ;
    }
  }
  area() {
    throw new Error("Subclass must implement area()") ;
  }
}

class Square extends AbstractShape {
  constructor(side) {
    super() ;
    this.side = side ;
  }
  area() {
    return this.side * this.side ;
  }
}

// new AbstractShape() ; // TypeError: Cannot instantiate abstract class
console.log(new Square(4).area()) ; // 16

//---------------- Mixins (composition via functions) -----------------
// JS supports single inheritance only — mixins compose behavior
// Pattern: a function that returns a subclass expression

const Serializable = (Base) => class extends Base {
  serialize() {
    return JSON.stringify(this) ;
  }
  static deserialize(json) {
    return Object.assign(new this(), JSON.parse(json)) ;
  }
} ;

const Comparable = (Base) => class extends Base {
  compare(other) {
    return this.id - other.id ;
  }
} ;

class Entity {
  constructor(id, name) {
    this.id = id ;
    this.name = name ;
  }
}

class User extends Serializable(Comparable(Entity)) {
  constructor(id, name, email) {
    super(id, name) ;
    this.email = email ;
  }
}

const u = new User(1, "Alice", "alice@example.com") ;
console.log(u.serialize()) ;    // '{"id":1,"name":"Alice","email":"alice@example.com"}'
console.log(u.compare({ id: 2 })) ; // -1

//---------------- Class Fields Initialization Order -----------------
// When `new` is called:
// 1. Parent class fields and constructor (recursively up the chain)
// 2. Derived class fields
// 3. Derived class constructor body (after super())

class ParentInit {
  parentField = console.log("1. parent field") ;
  constructor() {
    console.log("2. parent constructor") ;
  }
}

class ChildInit extends ParentInit {
  childField = console.log("3. child field") ;
  constructor() {
    super() ;
    console.log("4. child constructor") ;
  }
}

new ChildInit() ;
// Output: 1. parent field, 2. parent constructor, 3. child field, 4. child constructor

//---------------- Class as a First-Class Value -----------------
// Classes can be passed as arguments, returned from functions, stored in arrays

const registry = [] ;

function register(Cls) {
  registry.push(Cls) ;
  return Cls ;
}

class Foo { constructor() { this.type = "foo" ; } }
register(Foo) ;
register(class Bar { constructor() { this.type = "bar" ; } }) ;

for (const Cls of registry) {
  const instance = new Cls() ;
  console.log(instance.type) ;  // "foo", "bar"
}

// Factory function returning a class:
function createCounterClass(start) {
  return class {
    constructor() { this.count = start ; }
    increment() { return ++this.count ; }
  } ;
}

const CounterFrom10 = createCounterClass(10) ;
const cf = new CounterFrom10() ;
console.log(cf.increment()) ; // 11

//---------------- Class Expressions and Dynamic Names -----------------
const methodName = "dynamicMethod" ;
const DynamicClass = class {
  [methodName]() { return "dynamic!" ; }  // computed method name
} ;
console.log(new DynamicClass().dynamicMethod()) ; // "dynamic!"

//---------------- Accessors and Prototype Methods -----------------
// All instance methods are on Class.prototype (shared, NOT copied per instance)

class Greeter {
  greet() { return "hi" ; }
}
const g1 = new Greeter() ;
const g2 = new Greeter() ;
console.log(g1.greet === g2.greet) ;           // true — same function
console.log(Object.getOwnPropertyNames(Greeter.prototype)) ; // ["constructor", "greet"]

// Adding a method to the prototype after class definition:
Greeter.prototype.bye = function() { return "bye" ; } ;
console.log(g1.bye()) ; // "bye"

// Note: class methods are non-enumerable by default (unlike manually assigned ones)

//---------------- Error Handling in Constructors -----------------
// Constructors can throw — the `new` expression fails and no object is returned
class PositiveNumber {
  constructor(value) {
    if (typeof value !== "number" || value <= 0) {
      throw new TypeError("Value must be a positive number") ;
    }
    this.value = value ;
  }
}

// const bad = new PositiveNumber(-5) ; // TypeError
console.log(new PositiveNumber(5).value) ; // 5

//---------------- Returning Objects from Constructors -----------------
// If a constructor returns an OBJECT, `new` returns that object instead of `this`
// Returning a primitive is ignored — `this` is returned

class Weird {
  constructor() {
    return { custom: true } ;       // overrides `this`
  }
}
console.log(new Weird()) ;          // { custom: true }

class Normal {
  constructor() {
    return 42 ;                     // ignored — `this` is returned
  }
}
console.log(new Normal()) ;         // Normal {}

//---------------- Built-in Class Extension -----------------
// You can extend built-ins: Array, Error, Map, etc.

class CustomError extends Error {
  constructor(message, code) {
    super(message) ;
    this.name = "CustomError" ;
    this.code = code ;
  }
}

try {
  throw new CustomError("Something failed", 500) ;
} catch (err) {
  console.log(err instanceof CustomError) ; // true
  console.log(err instanceof Error) ;       // true
  console.log(err.message) ;                // "Something failed"
  console.log(err.code) ;                   // 500
  console.log(err.name) ;                   // "CustomError"
}

// Extending Array:
class MyArray extends Array {
  last() {
    return this[this.length - 1] ;
  }
  sum() {
    return this.reduce((a, b) => a + b, 0) ;
  }
}
const ma = new MyArray(1, 2, 3) ;
console.log(ma.last()) ;            // 3
console.log(ma.sum()) ;             // 6
console.log(ma instanceof Array) ;  // true

//---------------- Classes vs Factory Functions -----------------
// Class:  syntax sugar over prototypes, uses `new`, instanceof works, single inheritance
// Factory: plain function returning an object, composition-friendly, no `new`, no instanceof
// Both are valid — classes are more familiar to OOP devs, factories are more flexible

// Class version
class UserClass {
  constructor(name) { this.name = name ; }
  greet() { return `Hi ${this.name}` ; }
}

// Factory version — encapsulation via closures
function createUser(name) {
  const privateToken = Math.random() ;
  return {
    name,
    greet() { return `Hi ${name}` ; },
    getToken() { return privateToken ; },
  } ;
}

// Composition example with factories:
function createSpeaker(name) {
  return {
    speak() { return `${name} speaks` ; },
  } ;
}
function createWalker(name) {
  return {
    walk() { return `${name} walks` ; },
  } ;
}
function createRobot(name) {
  return {
    ...createSpeaker(name),
    ...createWalker(name),
    name,
  } ;
}
const robot = createRobot("R2D2") ;
console.log(robot.speak(), robot.walk()) ; // "R2D2 speaks" "R2D2 walks"

//---------------- Class vs Prototype (under the hood) -----------------
// Classes compile down to prototype-based code

// Class version:
class PointClass {
  constructor(x, y) { this.x = x ; this.y = y ; }
  toString() { return `(${this.x}, ${this.y})` ; }
}

// Equivalent constructor function:
function PointFunc(x, y) {
  this.x = x ;
  this.y = y ;
}
PointFunc.prototype.toString = function() {
  return `(${this.x}, ${this.y})` ;
} ;

// Both produce objects with the same prototype chain behavior
const p1 = new PointClass(1, 2) ;
const p2 = new PointFunc(1, 2) ;
console.log(p1.toString()) ; // "(1, 2)"
console.log(p2.toString()) ; // "(1, 2)"

// Differences:
// 1. Class methods are non-enumerable; prototype methods are enumerable
// 2. Classes always run in strict mode
// 3. Classes are not hoisted
// 4. Class constructors cannot be called without `new`

//---------------- Class Decorators (proposal / Stage 3) -----------------
// Decorators are not yet standard (2024: Stage 3, not in most runtimes without transpiler)
// They allow wrapping classes and methods — look like `@decorator` syntax
// Not covered in detail here — wait for standardization or use TypeScript/Babel

//---------------- Common Pitfalls -----------------
// 1. Calling a class without `new` -> TypeError (unlike constructor functions)
// 2. Using `this` before `super()` in a derived constructor -> ReferenceError
// 3. Forgetting to return the object in a constructor when using factory patterns
// 4. Class declarations are NOT hoisted — using before declaration throws ReferenceError
// 5. Static methods cannot access instance `this` — `this` is the class itself
// 6. Private `#fields` are NOT inherited by subclasses — they're truly private
// 7. Getters/setters cannot have the same name as a field (be careful with `_` convention)
// 8. Methods added to a class after definition are enumerable; class body methods are not
// 9. `super` in a method refers to the parent's PROTOTYPE, not the parent instance
// 10. Class fields initialize AFTER super() in derived classes — careful with field order
// 11. `instanceof` fails across realms (iframes, vm contexts) — use Symbol.hasInstance or duck typing
// 12. Extending built-ins (Array, Error) works but has quirks with species and Symbol.species
// 13. `new.target` is undefined outside constructors — used to detect `new`
// 14. Class expressions with same name as variable — class name is only scoped inside
// 15. Object.freeze / sealed patterns — freezing a class's prototype prevents extension
// 16. Arrow methods vs regular methods — arrow methods capture `this`, useful for callbacks
// 17. Constructor returning primitive is ignored; returning object replaces `this`
// 18. `static` blocks run once at class definition — not per instance
// 19. `extends null` is valid but calling super() throws — rare edge case
// 20. Circular inheritance throws — no self-referential `extends`

//---------------- Arrow Functions in Classes -----------------
// Class fields can be arrow functions — `this` is bound at construction
// Useful for callbacks that need `this` (e.g., setTimeout, event listeners)

class Button {
  constructor(label) {
    this.label = label ;
    this.count = 0 ;
  }

  // Arrow field method — `this` is bound to the instance
  handleClick = () => {
    this.count++ ;
    console.log(`${this.label} clicked ${this.count} times`) ;
  } ;

  // Regular method — `this` depends on how it's called
  regularMethod() {
    console.log(this.label) ;
  }
}

const btn = new Button("Submit") ;
const handler = btn.handleClick ;
handler() ;             // works — `this` bound to btn
handler() ;             // count = 2

// const regHandler = btn.regularMethod ;
// regHandler() ;       // TypeError: this is undefined (strict mode)

// Memory caveat: arrow field methods create a NEW function per instance
// Class methods on prototype are shared — arrow fields trade memory for `this` binding

//---------------- When to Use Classes vs Other Patterns -----------------
// Use classes when:
//   - You need multiple instances with shared behavior
//   - You need inheritance (extends, super)
//   - You need instanceof checks
//   - You're building domain models (User, Order, Product)
//   - You need private state with syntax enforcement (#fields)
//
// Use factory functions when:
//   - You want composition instead of inheritance
//   - You need closure-based privacy (no class syntax)
//   - You want small, flexible object creation
//   - You're building a simple "struct" (just data + methods)
//
// Use plain objects when:
//   - You only need one instance
//   - No methods, no inheritance — just data
//
// Use prototypes directly when:
//   - You're debugging or building a low-level library
//   - You want fine control over the prototype chain

//---------------- Summary of Class Syntax -----------------
// class Name extends Parent {
//   // fields (initialized per instance)
//   field = value ;
//   #privateField = value ;
//   static staticField = value ;
//   static #privateStaticField = value ;
//
//   // static initialization block (runs once at class definition)
//   static { ... }
//
//   // constructor (runs on `new`)
//   constructor(...args) {
//     super(...args) ;   // must be first in derived class
//     this.field = ... ;
//   }
//
//   // methods (on prototype, shared)
//   method() { ... }
//   #privateMethod() { ... }
//   static staticMethod() { ... }
//
//   // getters/setters
//   get prop() { ... }
//   set prop(value) { ... }
//   get #privateProp() { ... }
//   set #privateProp(value) { ... }
//
//   // computed names
//   [symbolOrExpr]() { ... }
// }