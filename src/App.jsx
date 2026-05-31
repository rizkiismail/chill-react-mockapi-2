import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import SeriesPage from "./pages/SeriesPage";
import FilmPage from "./pages/FilmPage";
import DaftarSayaPage from "./pages/DaftarSayaPage";
import DashboardPage from "./pages/DashboardPage";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchMovies,
  createMovie,
  editMovie,
  removeMovie,
} from "./redux/actions/movieActions";

export default function App() {
  const [view, setView] = useState("login");

  const user = useSelector((state) => state.auth.user);
  useEffect(() => {
    if (!user) {
      setView("login");
    } else {
      setView("home");
    }
  }, [user]);
  const dispatch = useDispatch();

  console.log("USER REDUX:", user);
  const mediaItems = useSelector((state) => state.movie.movies);

  const loading = useSelector((state) => state.movie.loading);

  const isAuthPage = view === "login" || view === "register";

  useEffect(() => {
    if (user) {
      dispatch(fetchMovies());
    }
  }, [dispatch, user]);

  if (!user) {
    return (
      <>
        {view === "login" && <LoginPage setView={setView} />}

        {view === "register" && <RegisterPage setView={setView} />}
      </>
    );
  }
  const handleAddItem = (movie) => {
    dispatch(createMovie(movie));
  };

  const handleUpdateItem = (movie) => {
    dispatch(editMovie(movie.firestoreId, movie));
  };

  const handleDeleteItem = (firestoreId) => {
    dispatch(removeMovie(firestoreId));
  };

  const handleAddToMyList = (movie) => {
    dispatch(
      editMovie(movie.firestoreId, {
        ...movie,
        isMyList: true,
      }),
    );
  };

  const handleRemoveFromMyList = (movie) => {
    dispatch(
      editMovie(movie.firestoreId, {
        ...movie,
        isMyList: false,
      }),
    );
  };

  const uniqueMovies = mediaItems.filter(
    (movie, index, self) =>
      index ===
      self.findIndex(
        (m) => m.title?.toLowerCase() === movie.title?.toLowerCase(),
      ),
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#181A1C] flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  const originalItems = uniqueMovies;

  const userAdded = [];

  const allFilms = uniqueMovies.filter((item) => item.type === "Film");

  const allSeries = uniqueMovies.filter((item) => item.type === "Series");

  return (
    <div className="min-h-screen bg-[#181A1C] text-grey-100 antialiased font-sans flex flex-col pt-1">
      {!isAuthPage && <Navbar currentView={view} setView={setView} />}

      <main className="flex-grow">
        {view === "home" && (
          <HomePage
            originalItems={originalItems}
            userAdded={userAdded}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {view === "series" && (
          <SeriesPage
            allSeries={allSeries}
            userSeries={[]}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {view === "film" && (
          <FilmPage
            allFilms={allFilms}
            userFilms={[]}
            onAddToMyList={handleAddToMyList}
          />
        )}

        {view === "daftar-saya" && (
          <DaftarSayaPage onRemoveFromMyList={handleRemoveFromMyList} />
        )}

        {view === "dashboard" && (
          <DashboardPage
            items={uniqueMovies}
            onAddItem={handleAddItem}
            onUpdateItem={handleUpdateItem}
            onDeleteItem={handleDeleteItem}
          />
        )}
      </main>

      {!isAuthPage && <Footer />}
    </div>
  );
}
