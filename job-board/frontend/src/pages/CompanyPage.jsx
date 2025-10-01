import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { companyQuery, getCompany } from "../graphql/queries";
import { useQuery } from "@apollo/client/react";
import useCompany from "../hooks/useCompany";

function CompanyPage() {
  const { companyId } = useParams();
  const { company, loading, error } = useCompany(companyId);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error loading company information</div>;
  }

  if (!company) {
    return <div>Company not found</div>;
  }
  return (
    <div>
      <h1 className="title">{company.name}</h1>
      <div className="box">{company.description}</div>
    </div>
  );
}

export default CompanyPage;
