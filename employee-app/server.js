import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

let employees = [
    { id: "1", name: "Lavish Bana", department: "IT", salary: 70000000 },
    { id: "2", name: "Raj Singh", department: "HR", salary: 50000000 }
];

let nextId = 3;

const typeDefs = `#graphql
    type Employee {
        id: ID!
        name: String!
        department: String!
        salary: Int!
    }

    type Query {
        employees: [Employee!]!
        employee(id: ID!): Employee
    }

    type Mutation {
        createEmployee(name: String!, department: String!, salary: Int!): Employee!
        updateEmployee(id: ID!, name: String, department: String, salary: Int): Employee
        deleteEmployee(id: ID!): Boolean!
    }
`;

function findIndex(id) {
    const index = employees.findIndex((e) => e.id === id);
    if (index === -1) throw new GraphQLError(`Employee with id ${id} not found`);
    return index;
}

const resolvers = {
    Query: {
        employees: () => employees,
        employee: (_, { id }) => employees.find((e) => e.id === id),
    },
    Mutation: {
        createEmployee: (_, args) => {
            const employee = { id: String(nextId++), ...args };
            employees.push(employee);
            return employee;
        },

        updateEmployee: (_, { id, ...changes }) => {
            const index = findIndex(id);
            const clean = Object.fromEntries(
                Object.entries(changes).filter(([_, value]) => value !== null)
            );
            employees[index] = { ...employees[index], ...clean };
            return employees[index];
        },

        deleteEmployee: (_, { id }) => {
            employees.splice(findIndex(id), 1);
            return true;
        }
    }
};

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`🚀 Server ready at ${url}`);