import { ApolloClient, InMemoryCache, gql, HttpLink } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";

const authLink = new SetContextLink(({ headers }) => {
  // get the authentication token from local storage if it exists

  const token = localStorage.getItem("accessToken");

  // return the headers to the context so httpLink can read them

  return {
    headers: {
      ...headers,

      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

export const client = new ApolloClient({
  link: authLink.concat(new HttpLink({ uri: "http://localhost:9000/graphql" })),
  cache: new InMemoryCache(),
});

export const getJobs = async ({ limit, offset }) => {
  const { data } = await client.query({
    query: gql`
      query getJobs($limit: Int, $offset: Int) {
        jobs(limit: $limit, offset: $offset) {
          items {
            id
            title
            description
            date
            company {
              id
              name
            }
          }
          totalCount
        }
      }
    `,
    variables: { limit, offset },
    fetchPolicy: "network-only",
  });

  return data.jobs;
};

const jobDetailFragment = gql`
  fragment JobDetail on Job {
    id
    title
    description
    date
    company {
      id
      name
    }
  }
`;

export const jobByIdQuery = gql`
  query JobById($id: ID!) {
    job(id: $id) {
      ...JobDetail
    }
  }
  ${jobDetailFragment}
`;

export const getJob = async (id) => {
  const { data } = await client.query({
    query: jobByIdQuery,
    variables: { id },
  });

  return data.job;
};

export const createJobMutation = gql`
  mutation addJob($input: JobInput!) {
    createJob(input: $input) {
      ...JobDetail
    }
  }
  ${jobDetailFragment}
`;

export const createJob = async ({ title, description }) => {
  const { data } = await client.mutate({
    mutation: createJobMutation,
    variables: { input: { title, description } },
    update: (cache, { data }) => {
      cache.writeQuery({
        query: jobByIdQuery,
        variables: { id: data.createJob.id },
        data: { job: data.createJob },
      });
    },
  });

  return data.createJob;
};

export const companyQuery = gql`
  query getCompany($id: ID!) {
    company(id: $id) {
      id
      name
      description
    }
  }
`;

export const getCompany = async (id) => {
  const { data } = await client.query({
    query: companyQuery,
    variables: { id },
  });

  return data.company;
};
