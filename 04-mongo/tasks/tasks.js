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

//5.1
use("company_db");
db.employees.findOne({email:"bob.jones@techcorp.com"});
db.employees.updateOne(
    {
        email:"bob.jones@techcorp.com"
    },
    {
        $inc: {salary:4000},
        $set:{is_remote:true},
        $push:{skills:"TypeScript"}
    }
);
db.employees.findOne({email:"bob.jones@techcorp.com"});

//5.2
use("company_db");
db.employees.find(
    {
        department: "Marketing",
        is_remote: false
    }
);

use("company_db");
db.employees.deleteMany(
    {
        department: "Marketing",
        is_remote: false
    }
);

use("company_db");
db.employees.find(
    {
        department: "Marketing",
        is_remote: false
    }
);

//6
use("company_db");
db.employees.aggregate(
    [
        {$match: {is_remote:true}},
        {$group: {
            _id: "$department",
            headcount: {$sum: 1}}
        },
        {$sort: {
            headcount:-1
        }}
    ]
)

//7
use("company_db");
db.employees.aggregate(
    [
        {$match: {is_remote:true}},
        {$group: {
            _id: "$city",
            avg_salary:{$avg: "$salary"},
            employees_count: {$sum: 1}}
        },
        {$sort: {
            avg_salary:-1
        }}
    ]
);

//8
use("ecommerce_db");
db.orders.aggregate(
    [
        {$match: {status:"COMPLETED"}},
        {$project:
            {
                _id: 0,
                order_id: 1,
                order_date: 1,
                customer_name: "$customer.full_name"
            }
        },
        {$sort: {
            order_date: 1
        }}
    ]
);

//9
use("ecommerce_db")
db.orders.aggregate(
    [
        {$match: {
            status:"COMPLETED"
        }},
        {$unwind: "$items"},
        {$group: {
            _id: "$customer.country",
            total_units: {
            $sum: "$items.quantity",
            },
            total_revenue: {
                $sum: {$multiply: ["$items.quantity","$items.unit_price"]}
            }
        }},
        {$sort: {
            total_revenue: -1
        }}
    ]
);

//10
use("ecommerce_db");
db.orders.aggregate(
    [
        {$match: {
            status:"COMPLETED",
        }},
        {$unwind: "$items"},
        {$group: {
            _id: "$customer.full_name",
            country: {$first: "customer.country"},
            total_spent:{$sum: {$multiply:["$items.quantity","$items.unit_price"]}},
            items_bought:{$sum: "$items.quantity"}
        }},
        {$match: {total_spent:{$gt:200}}},
        {$sort:{total_spent: -1}},
        {$out: 'top_spenders'}
    ]
)

use("ecommerce_db");
db.top_spenders.find()