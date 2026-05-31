import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../../services/api/movieService";
export const fetchMovies = () => async (dispatch) => {
  try {
    dispatch({
      type: "MOVIES_LOADING",
    });

    const data = await getMovies();

    dispatch({
      type: "MOVIES_SUCCESS",
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: "MOVIES_ERROR",
      payload: error.message,
    });
  }
};
export const createMovie = (movie) => async (dispatch) => {
  try {
    await addMovie(movie);

    dispatch(fetchMovies());
  } catch (error) {
    console.error(error);
  }
};
export const editMovie = (id, movie) => async (dispatch) => {
  try {
    await updateMovie(id, movie);

    dispatch(fetchMovies());
  } catch (error) {
    console.error(error);
  }
};
export const removeMovie = (id) => async (dispatch) => {
  try {
    await deleteMovie(id);

    dispatch(fetchMovies());
  } catch (error) {
    console.error(error);
  }
};
export const toggleMyList = (movie, isMyList) => async (dispatch) => {
  try {
    await updateMovie(movie.firestoreId, {
      ...movie,
      isMyList,
    });

    dispatch(fetchMovies());
  } catch (error) {
    console.error(error);
  }
};
