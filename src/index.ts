class Person {
    private name: string;
    private surname: string;
    private age: number;
    public constructor(name: string, surname: string, age: number) {
        this.name = name;
        this.surname = surname;
        this.age = age;
    }
    public setName(name: string): void {
        this.name = name;
    }
    public getName(): string {
        return this.name;
    }
    public setSurname(surname: string): void {
        this.surname = surname;
    }
    public getSurname(): string {
        return this.surname;
    }
    public setAge(age: number): void {
        this.age = age;
    }
    public getAge(): number {
        return this.age;
    }

    print(): void // public за замовчуванням
    {
        console.log("Ім'я: " + this.name);
        console.log("Прізвище: " + this.surname);
        console.log("Вік: " + this.age);
    }
    public static nameToUpper(person: Person) {
        return person.name.toUpperCase();
    }
    public static surnameToUpper(person: Person) {
        return person.surname.toUpperCase();
    }
}

let person: Person = new Person("Іван", "Іванов", 25);
person.print();
// console.log(person.name); // Помилка компіляції: приватна властивість недоступна
person.setName("Петро");
person.setSurname("Петров");
person.setAge(30);
person.print();
console.log("Ім'я у верхньому регістрі: " + Person.nameToUpper(person));
console.log("Прізвище у верхньому регістрі: " + Person.surnameToUpper(person));
let copy = person; // копіюються посилання
copy.print();
person.setName("Олексій");
person.setSurname("Олексєєв");
person.setAge(22);
copy.print();

class Operation {
    static PI: number = 3.14;
    static squareOfCircle(radius: number): number {
        return Operation.PI * radius * radius;
    }
}

let result = Operation.squareOfCircle(30);
console.log("Площа круга з радіусом 30 дорівнює " + result);
result = Operation.PI * 30 * 30;
console.log("Площа круга з радіусом 30 дорівнює " + result);

class User {
    // Визначення властивостей через конструктор
    constructor(private name?: string, private surname?: string, private age?: number) {
    }
    print(): void {
        console.log("Ім'я: " + this.name);
        console.log("Прізвище: " + this.surname);
        console.log("Вік: " + this.age);
    }
}

console.log("Користувач 1: ");
let user1: User = new User();
user1.print();
console.log("Користувач 2: ");
let user2: User = new User("Андрій");
user2.print();
console.log("Користувач 3: ");
let user3: User = new User("Андрій", "Кузнєцов");
user3.print();
console.log("Користувач 4: ");
let user4: User = new User("Андрій", "Кузнєцов", 30);
user4.print();