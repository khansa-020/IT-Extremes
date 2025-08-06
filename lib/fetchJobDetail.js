export async function fetchJobDetail(jobId) {
  const res = await fetch(
    `https://jsearch.p.rapidapi.com/job-details?job_id=${jobId}&country=us`,
    {
      method: "GET",
      headers: {
        "x-rapidapi-host": "jsearch.p.rapidapi.com",
        "x-rapidapi-key": "765c0fac93msh007183ca58c5ba9p14886djsn53c3e680741a",
      },
    }
  );

  const data = await res.json();
  return data.data?.[0]; // Assuming API returns an array
}
