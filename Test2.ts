import fs from 'fs';
const data = fs.readFileSync('./cat-data.json', 'utf-8');
const catData = JSON.parse(data);

type Human = {
    id: number;
    firstName: string;
    lastName: string;
};

type Cat = {
    id: number;
    name: string;
    ownerId: string;
};

const humans: Human[] = [
    { id: 1, firstName: 'John', lastName: 'Doe' },
    { id: 2, firstName: 'Jane', lastName: 'Smith' },
    { id: 3, firstName: 'Alice', lastName: 'Johnson' },
];

const cats: Cat[] = catData.map((cat: Cat)=>{
    return {id: cat.id, name: cat.name, ownerId: cat.ownerId};
});

console.log(cats);

// function to find the owner of the cat
function findOwner(cat: Cat, humans: Human[]): Human | undefined {
    return humans.find(human => human.id === parseInt(cat.ownerId));
}
console.log("The owner of the cat is:" + findOwner(cats[2], humans)?.firstName);

// function to find the cats that dont have an owner
function findCatswithoutOwner(cats: Cat[], humans: Human[]): Cat[] {
    return cats.filter(cat=> !humans.find(human => human.id === parseInt(cat.ownerId)));
}

console.log("Cats without owner: " + findCatswithoutOwner(cats, humans).map(cat=>cat.name));

//Null and undefined are equal. They are both types that represent the absence of a value. However, they are used in different contexts and have different meanings:
//Null is an assignment value that represents the intentional absence of any object value. It is often used to indicate that a variable should not point to any object or value.
//Undefined, on the other hand, is a type that indicates that a variable has been declared but has not yet been assigned a value. It is the default value of uninitialized variables.
//OwnerId == null & OwnerId == undefined are both true if OwnerId is either null or undefined. This is because the loose equality operator (==) performs type coercion, allowing for comparison between different types.
// but if OwnerId === null would be true but OwnerId === undefined would be false because the strict equality operator (===) does not perform type coercion and checks for both value and type equality.
// The only case we would typically use == is when we want to check if a variable is either null or undefined, as in the first example above. In all other cases, it is recommended to use === to avoid unexpected type coercion issues.

// Example:
let exampleVar: string | null | undefined;
console.log(exampleVar == null); // true
console.log(exampleVar === null); // false
console.log(exampleVar === undefined); // true
exampleVar = null;
console.log(exampleVar == null); // true
console.log(exampleVar === null); // true
console.log(exampleVar === undefined); // false
exampleVar = "Hello";
console.log(exampleVar == null); // false
console.log(exampleVar === null); // false
console.log(exampleVar === undefined); // false


// Create a function to display the cats of each person
function listOfHumansWithTheirCats(humans: Human[], cats: Cat[]): { human: Human; cats: Cat[]}[] {
    return humans.map(human => {
        return {human: human, cats: cats.filter(cat => parseInt(cat.ownerId) === human.id) };
    });
}
console.log(listOfHumansWithTheirCats(humans, cats));

//
function countCatsForOwner(human: Human, cats: Cat[]): number {
    return cats.filter(cat => parseInt(cat.ownerId) === human.id).length;
}
console.log(`Number of cats owned by ${humans[3].firstName}: ${countCatsForOwner(humans[0], cats)}`);

function ex6() {
    humans.forEach(human => {
        const catCount = countCatsForOwner(human, cats);
        console.log(`${human.firstName} owns ${catCount} cat(s).`);
    });
}

ex6();