//this file will tell the structure of data
//graphql - tag to form schema in graphql
const {gql} = require("graphql-tag");


//typeDefs defines your GraphQL schema — the structure of data your API provides.
//gql lets you write GraphQL code inside JavaScript

const typeDefs = gql `
type Product{
id:ID!
title:String!
category:String!
price : Float!
inStock : Boolean!

}

type Query { 
products : [Product!]!
product(id:ID!): Product 
}

`;




module.exports = typeDefs;