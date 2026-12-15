# 1

## 1
CREATE (p:Person {name: "Alice Smith", role: "Backend Developer", salary: 85000, remote: true})
RETURN p;

## 2
CREATE (c:Company {name: "TechCorp", industry: "Software", city: "New York"})
RETURN c;

## 3
MATCH (p:Person {name: "Alice Smith"}),(c:Company {name:"TechCorp"})
CREATE (p)-[r:WORKS_FOR {since: 2021,employment_type: "Full-time"}]->(c)
RETURN p,r,c;

# 2

## 1
MATCH (c:Company {name: "TechCorp"})
RETURN c;

## 2
CREATE (p:Person {name: "Bob Jones", role: "Frontend Developer", salary: 78000, remote: false})
RETURN p;
## 3

MATCH (p:Person {name: "Bob Jones"}),(c:Company {name:"TechCorp"})
CREATE (p)-[r:WORKS_FOR {since: 2022,employment_type: "Full-time"}]->(c)
RETURN p,r,c;

# 3

## 2
MATCH (p:Person),(pr:Project)
MERGE (p)-[r:ASSIGNED_TO]->(pr)
RETURN p,r,pr

# 4 