"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
var a = 122;
var b = 55;
// a = "kk";
function abc() {
    console.log("Hiiiiiiiiiiiiiiii");
}
abc();
let h = 11;
// arrays
let abv = [1, 23, 4, 5, 'malaika'];
let arr = [1, 2, 3, 4, { name: 'malaika' }];
let arrr = [1, 2, 3, 4, 5,];
//tuples
let arr2 = [11, 'malaika'];
//enums [ enumerations ]
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["APPLICANT"] = "applicant";
    UserRoles["RECRUITER"] = "recruiter";
})(UserRoles || (UserRoles = {}));
UserRoles.APPLICANT;
//
let l;
l = 1;
l = "ll";
// void                         
function mmm() {
    return 2;
}
function abcd(obj) {
    obj.gender;
}
abcd({ name: "malaika", email: "malaika@yopmail.com" });
function kk(obj) {
}
let o;
// Class:
class Device {
    name = "lg";
    price = 10000;
    catogery = "digital";
}
let d1 = new Device();
let d2 = new Device();
// constructor
class bottleMaker {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}
let b1 = new bottleMaker("Milton", 45000);
let b2 = new bottleMaker("Miltonnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn", 45000);
//------------
class cookie {
    name;
    price;
    constructor(name, price = 50) {
        this.name = name;
        this.price = price;
    }
}
let c1 = new cookie("chocolateChip");
//# sourceMappingURL=app.js.map