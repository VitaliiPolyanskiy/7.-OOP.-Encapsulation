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

    print(): void // public по умолчанию
    {
        console.log("Имя: " + this.name);
        console.log("Фамилия: " + this.surname);
        console.log("Возраст: " + this.age);
    }
    public static nameToUpper(person: Person) {
        return person.name.toUpperCase();
    }
    public static surnameToUpper(person: Person) {
        return person.surname.toUpperCase();
    }
}

let person: Person = new Person("Иван", "Иванов", 25);
person.print();
// console.log(person.name); // Ошибка компиляции: приватное свойство недоступно
person.setName("Петр");
person.setSurname("Петров");
person.setAge(30);
person.print();
console.log("Имя в верхнем регистре: " + Person.nameToUpper(person));
console.log("Фамилия в верхнем регистре: " + Person.surnameToUpper(person));
let copy = person; // копируются ссылки
copy.print();
person.setName("Алексей");
person.setSurname("Алексеев");
person.setAge(22);
copy.print();

class Operation {
    static PI: number = 3.14;
    static squareOfCircle(radius: number): number {
        return Operation.PI * radius * radius;
    }
}

let result = Operation.squareOfCircle(30);
console.log("Площадь круга с радиусом 30 равна " + result);
result = Operation.PI * 30 * 30;
console.log("Площадь круга с радиусом 30 равна " + result);

class User {
    // Определение свойств через конструктор
    constructor(private name?: string, private surname?: string, private age?: number) {
    }
    print(): void {
        console.log("Имя: " + this.name);
        console.log("Фамилия: " + this.surname);
        console.log("Возраст: " + this.age);
    }
}

let user1: User = new User();
user1.print();
let user2: User = new User("Андрей");
user2.print();
let user3: User = new User("Андрей", "Кузнецов");
user3.print();
let user4: User = new User("Андрей", "Кузнецов", 30);
user4.print();