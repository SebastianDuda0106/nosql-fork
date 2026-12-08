//1
use("company_db");
db.employees.find(
    {department: "Engineering"}
);

//2
use("company_db");
db.employees.insertOne(
    {
        first_name: "Liam",
        last_name: "Carter",
        email: "liam.carter@techcorp.com",
        department: "Data",
        salary: 87000,
        is_remote: true,
        skills: ["Python", "MongoDB"]
    }
)
db.employees.findOne(
    {
        email: "liam.carter@techcorp.com"
    }
)

//3
use("company_db");
db.employees.find(
    {
        is_remote: true
    },
    {
        _id:0,
        first_name: 1,
        last_name: 1,
        salary: 1
    }
).sort({salary: -1})

//4
use("company_db");
db.employees.find(
    {
        salary:{$gt:75000},
        city:{$in:["New York","Chicago"]},
        skills:{$all:["Python"]}
    },
)
.sort({salary: -1})
.limit(2)