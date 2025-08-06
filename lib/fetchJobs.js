export const fetchJobs = async () => {
  try {
    const response = await fetch(
      "https://jsearch.p.rapidapi.com/search?query=developer%20jobs%20in%20chicago&page=1&num_pages=1&country=us&date_posted=all",
      {
        method: "GET",
        headers: {
          "x-rapidapi-host": "jsearch.p.rapidapi.com",
          "x-rapidapi-key": "765c0fac93msh007183ca58c5ba9p14886djsn53c3e680741a",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("API fetch error:", error);
    return [];
  }
};
