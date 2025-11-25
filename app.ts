var a = 122;
var b = 55;
// a = "kk";
function abc() {
    console.log("Hiiiiiiiiiiiiiiii");
} 
abc();

let h = 11;
// arrays
let abv = [1,23,4,5,'malaika']
let arr = [1,2,3,4,{name: 'malaika'}]
let arrr : number[] = [1,2,3,4,5,]

//tuples
let arr2:[number, string] = [11, 'malaika'];

//enums [ enumerations ]
enum UserRoles{
    ADMIN = 'admin',
    APPLICANT = 'applicant',
    RECRUITER = 'recruiter'
}

UserRoles.APPLICANT

//
let l;
l=1;
l="ll";

// void                         
function mmm () : number{
    return 2
}
// any, unknown, undefined, null, void, never

// Type inference
// Type annotations
// extending interfaces

// interface and type aliases
interface User {
    name: string, 
    email: string,
    gender?: string,
}

function abcd(obj:User){
    obj.gender
}

abcd({name: "malaika", email: "malaika@yopmail.com"});

// Extending interface
interface nnn {
    name: string,
    email: string,
    password: string
}

interface mm extends nnn{
    gender: string
}

function kk (obj:mm){
    
}

//type alias
type value = string | number | boolean;
 
let o: value;

// Class:
class Device {
    name = "lg";
    price= 10000;
    catogery = "digital";
}

let d1 = new Device();
let d2 = new Device();


// constructor
class bottleMaker {
    constructor( public name:string, public price:number ) {}
}

let b1 = new bottleMaker("Milton", 45000);
let b2 = new bottleMaker("Milton", 45000);
//------------
class cookie {
    constructor( public name:string, public price:number= 50 ) {}
}
let c1 = new cookie("chocolateChip")


// constructor
class bottleMakker {
    constructor( public name:string, public price:number ) {}
}

let b11 = new bottleMaker("Milton", 45000);
let b22 = new bottleMaker("Milton", 45000);
//------------
class cookkie {
    constructor( public name:string, public price:number= 50 ) {}
}
let c11 = new cookie("chocolateChip")


// constructor
class bottlleMaker {
    constructor( public name:string, public price:number ) {}
}

let b12 = new bottleMaker("Milton", 45000);
let b21 = new bottleMaker("Milton", 45000);
//------------
class cookiie {
    constructor( public name:string, public price:number= 50 ) {}
}
let c12 = new cookie("chocolateChip")


