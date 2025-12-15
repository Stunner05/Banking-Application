import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";

const resolvers = {
	Query: {
		hello: () => "world",
	},
};

const typeDefs = `#graphql
  type Query {
    hello: String
  }
`;

const server = new ApolloServer({
	resolvers,
	typeDefs,
});

// Create Next.js handler for Apollo
const handler = startServerAndCreateNextHandler(server);

// ✅ Export named POST method — Apollo handles GraphQL over POST
export const POST = handler;

// ✅ (Optional) also allow GET for testing in browser or GraphQL IDE
export const GET = handler;
