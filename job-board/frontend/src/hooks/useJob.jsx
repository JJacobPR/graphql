import { useQuery } from "@apollo/client/react";
import { jobByIdQuery } from "../graphql/queries";

const useJob = (id) => {
  const { data, loading, error } = useQuery(jobByIdQuery, {
    variables: { id },
    fetchPolicy: "network-only",
  });

  return { loading, error, job: data ? data.job : null };
};

export default useJob;
