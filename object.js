// JavaScript Objects - 25 Practice Questions
// Chapter 04

// Question 1
{
    let student = {
        name: "Ali",
        age: 20,
        major: "Computer Science",
        grade: "B"
    };

    console.log("Question 1");
    console.log(student);
}

// Question 2
{
    let car = {
        brand: "Toyota",
        model: "Corolla",
        color: "Blue",
        year: 2023
    };

    console.log("Question 2");
    console.log(car.brand);
    console.log(car.model);
}

// Question 3
{
    let book = {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        pages: 180,
        genre: "Fiction"
    };

    console.log("Question 3");
    console.log(book["title"]);
    console.log(book["author"]);
}

// Question 4
{
    let student = {
        name: "Ali",
        age: 20,
        major: "Computer Science",
        grade: "B"
    };

    student.age = 21;
    student.grade = "A";

    console.log("Question 4");
    console.log(student);
}

// Question 5
{
    let customer = {
        name: "Hodan",
        phone: "0612345678",
        city: "Mogadishu"
    };

    customer["city"] = "Hargeisa";

    console.log("Question 5");
    console.log(customer);
}

// Question 6
{
    let student = {
        name: "Amina",
        major: "Data Science"
    };

    student.nationality = "Somali";
    student["phoneNumber"] = "0615555555";

    console.log("Question 6");
    console.log(student);
}

// Question 7
{
    let student = {
        name: "Ahmed",
        age: 22,
        major: "Information Technology",

        greet: function() {
            console.log("Hello, my name is " + this.name);
        }
    };

    console.log("Question 7");
    student.greet();
}

// Question 8
{
    let bankAccount = {
        holderName: "Mohamed",
        balance: 2500,

        showBalance: function() {
            console.log("Name: " + this.holderName);
            console.log("Balance: " + this.balance);
        }
    };

    console.log("Question 8");
    bankAccount.showBalance();
}

// Question 9
{
    let product = {
        name: "Laptop",
        price: 750,
        quantity: 10,

        calculateTotal: function() {
            return this.price * this.quantity;
        }
    };

    console.log("Question 9");
    console.log("Total: " + product.calculateTotal());
}

// Question 10
{
    let employee = {
        name: "Fatima",
        position: "Developer",
        department: "IT",
        salary: 900
    };

    console.log("Question 10");

    for (let key in employee) {
        console.log(key + ": " + employee[key]);
    }
}

// Question 11
{
    let student = {
        name: "Hassan",
        age: 21,
        major: "Computer Science",
        grade: "A"
    };

    console.log("Question 11");
    console.log(Object.keys(student));
}

// Question 12
{
    let student = {
        name: "Maryan",
        age: 20,
        major: "Data Science",
        grade: "B"
    };

    console.log("Question 12");
    console.log(Object.values(student));
}

// Question 13
{
    let product = {
        name: "Phone",
        price: 350,
        category: "Electronics",
        stock: 20
    };

    console.log("Question 13");
    console.log(Object.entries(product));
}

// Question 14
{
    let student = {
        name: "Ahmed",
        age: 21,
        major: "Computer Science",
        courses: ["JavaScript", "Python", "SQL"]
    };

    console.log("Question 14");
    console.log("Name: " + student.name);
    console.log("Courses: " + student.courses);
}

// Question 15
{
    let employee = {
        name: "Hodan",
        position: "Data Analyst",
        skills: ["Python", "SQL", "Excel", "Power BI"]
    };

    console.log("Question 15");
    console.log("Name: " + employee.name);
    console.log("Skills: " + employee.skills);
}

// Question 16
{
    let restaurant = {
        name: "Hodan Restaurant",
        location: "Mogadishu",
        menu: ["Rice", "Pasta", "Chicken", "Fish"]
    };

    console.log("Question 16");
    console.log("Restaurant: " + restaurant.name);
    console.log("First Item: " + restaurant.menu[0]);
    console.log("Last Item: " + restaurant.menu[3]);
}

// Question 17
{
    let student = {
        name: "Amina",
        courses: ["Statistics", "Python", "Machine Learning", "Database"]
    };

    student.courses.push("NLP");
    student.courses[3] = "SQL";

    console.log("Question 17");
    console.log(student);
}

// Question 18
{
    let student = {
        name: "Abdullahi",

        address: {
            city: "Mogadishu",
            district: "Hodan",
            street: "Makaar"
        }
    };

    console.log("Question 18");
    console.log("Name: " + student.name);
    console.log("City: " + student.address.city);
}

// Question 19
{
    let customer = {
        name: "Khadra",

        account: {
            accountNumber: "ACC5001",
            accountType: "Savings",
            balance: 3200
        }
    };

    console.log("Question 19");
    console.log("Name: " + customer.name);
    console.log("Balance: " + customer.account.balance);
}

// Question 20
{
    let employee = {
        name: "Hassan",
        position: "IT Manager",

        contact: {
            phone: "0611122334",
            email: "hassan@company.com"
        }
    };

    employee.contact.phone = "0619999999";

    console.log("Question 20");
    console.log(employee.contact);
}

// Question 21
{
    let student = {
        name: "Mohamed",
        studentId: "S001",
        courses: ["JavaScript", "Database", "Networking"],

        address: {
            city: "Mogadishu",
            district: "Wadajir"
        }
    };

    console.log("Question 21");
    console.log("Name: " + student.name);
    console.log("Second Course: " + student.courses[1]);
    console.log("City: " + student.address.city);
}

// Question 22
{
    let product = {
        name: "Laptop",
        price: 900,
        features: ["8GB RAM", "256GB SSD", "Core i5"],

        supplier: {
            name: "SomTech",
            country: "Somalia"
        }
    };

    console.log("Question 22");
    console.log("Product: " + product.name);
    console.log("Features: " + product.features);
    console.log("Supplier: " + product.supplier.name);
}

// Question 23
{
    function Student(name, age, major) {
        this.name = name;
        this.age = age;
        this.major = major;
    }

    let student1 = new Student("Ali", 20, "Computer Science");
    let student2 = new Student("Amina", 22, "Data Science");

    console.log("Question 23");
    console.log(student1);
    console.log(student2);
}

// Question 24
{
    class Car {
        constructor(brand, year) {
            this.brand = brand;
            this.year = year;
        }

        showInfo() {
            console.log("Brand: " + this.brand);
            console.log("Year: " + this.year);
        }
    }

    let car1 = new Car("Toyota", 2022);
    let car2 = new Car("BMW", 2024);

    console.log("Question 24");
    car1.showInfo();
    car2.showInfo();
}

// Question 25
{
    let jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

    let student = JSON.parse(jsonData);

    console.log("Question 25");
    console.log("Name: " + student.name);
    console.log("Courses: " + student.courses);

    student.university = "Jamhuriya University";

    let newJSON = JSON.stringify(student);

    console.log(newJSON);
}