import { useQuery } from "@apollo/client/react";
import { companyQuery } from "../graphql/queries";

const useCompany = (id) => {
  const { data, loading, error } = useQuery(companyQuery, { variables: { id } });

  return { loading, error, company: data ? data.company : null };
};

export default useCompany;
