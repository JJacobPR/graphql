import { getJobs, getJob, getJobsByCompany, createJob, deleteJob, updateJob, getJobPages } from "../db/jobs.js";
import { companyLoader, getCompany } from "../db/companies.js";
import { GraphQLError } from "graphql";

export const resolvers = {
  Query: {
    jobs: async (_, { limit, offset }) => {
      const items = await getJobs(limit, offset);
      const totalCount = await getJobPages();
      return { items, totalCount };
    },
    job: async (_, { id }) => getJob(id),
    company: async (_, { id }) => {
      const company = await getCompany(id);
      if (!company) {
        throw new GraphQLError(`Company not found: ${id}`, { extensions: { code: "NOT_FOUND" } });
      }
      return company;
    },
  },
  Mutation: {
    createJob: async (_, { input: { title, description } }, { user }) => {
      if (!user) {
        throw new GraphQLError("Unauthorized", { extensions: { code: "UNAUTHORIZED" } });
      }

      return createJob({ companyId: user.companyId, title, description });
    },
    deleteJob: (_, { id }) => deleteJob(id),
    updateJob: async (_, { id, input: { title, description } }) => updateJob({ id, title, description }),
  },
  Job: {
    date: (job) => job.createdAt.slice(0, 10),
    company: (job) => companyLoader.load(job.companyId),
  },
  Company: {
    jobs: (company) => getJobsByCompany(company.id),
  },
};
