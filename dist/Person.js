"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let person1 = {
    name: 'Joe',
    age: 42,
    isStudent: true,
};
let person2 = {
    name: 'Jill',
    age: 66,
    isStudent: false,
    address: {
        street: '123 Main St.',
        city: 'Anytown',
        country: 'USA',
    }
};
function displayInfo(person) {
    console.log(`${person.name} lives at ${person.address.street}`);
}
displayInfo(person1);
let people = [person1, person2];
