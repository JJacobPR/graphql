import { useEffect, useState } from "react";
import JobList from "../components/JobList";
import { getJobs } from "../graphql/queries";

const LIMIT = 10;

function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    const fetchJobs = async () => {
      const { items: jobs, totalCount } = await getJobs({ limit: LIMIT, offset: currentPage * LIMIT });
      setJobs(jobs);
      setTotalCount(totalCount);
    };
    fetchJobs();
  }, [currentPage]);

  return (
    <div>
      <h1 className="title">Job Board</h1>
      {jobs && <JobList jobs={jobs} />}
      <div className="pagination">
        <button className="button" onClick={() => setCurrentPage(Math.max(0, currentPage - 1))} disabled={currentPage === 0}>
          Previous
        </button>
        <p>
          Page {currentPage + 1} of {Math.ceil(totalCount / LIMIT)}
        </p>
        <button className="button" onClick={() => setCurrentPage(currentPage + 1)} disabled={(currentPage + 1) * LIMIT >= totalCount}>
          Next
        </button>
      </div>
    </div>
  );
}

export default HomePage;
