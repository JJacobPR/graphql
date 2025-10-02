import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "./schema.graphql",
  generates: {
    "src/generated/graphql.ts": {
      plugins: ["typescript", "typescript-resolvers"],
      config: {
        mappers: {
          User: "./src/db/types#UserEntity",
          Job: "./src/db/types#JobEntity",
          Company: "./src/db/types#CompanyEntity",
        },
        skipTypename: true,
      },
    },
  },
};

export default config;
