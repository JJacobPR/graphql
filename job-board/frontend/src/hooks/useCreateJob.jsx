import { useMutation } from "@apollo/client/react";
import { createJobMutation, jobByIdQuery } from "../graphql/queries";

const useCreateJob = () => {
  const [mutate, result] = useMutation(createJobMutation);

  const createJob = async (title, description) => {
    const { data } = await mutate({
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

  return { createJob, result };
};

export default useCreateJob;
