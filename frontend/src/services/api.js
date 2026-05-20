const BASE_URL = "https://api.themoviedb.org/3";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZjZmMmM3MTZiNTM1MmRmODk0MGJjMjdmN2EyNmI5ZSIsIm5iZiI6MTc3OTAzNzAxMS4wNzMsInN1YiI6IjZhMDlmMzUzZmY0NjUyNTYwZjc2ODIzMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.3vsT9jjz8X_JoAcWjaDF5mW_VwSnAsd0CYdqKAmKyEI",
  },
};

export const getPopularMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/movie/popular`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to search movies");
  }

  const data = await response.json();
  return data.results;
};