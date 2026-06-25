import React, { useState, useMemo } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import { ethiopianMovies } from '../data/movies';

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [watchlist, setWatchlist] = useState([]);

  // Memoize genre list to avoid recalculation
  const genres = useMemo(() => {
    return ['all', ...new Set(ethiopianMovies.map(m => m.genre))];
  }, []);

  // Memoize filtered and sorted movies
  const filteredMovies = useMemo(() => {
    let movies = ethiopianMovies;

    // Filter by genre
    if (selectedGenre !== 'all') {
      movies = movies.filter(movie => movie.genre === selectedGenre);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      movies = movies.filter(movie =>
        movie.title.toLowerCase().includes(term) ||
        movie.director.toLowerCase().includes(term) ||
        movie.description.toLowerCase().includes(term)
      );
    }

    // Sort movies
    movies = [...movies].sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'year':
          return b.year - a.year;
        case 'director':
          return a.director.localeCompare(b.director);
        default:
          return 0;
      }
    });

    return movies;
  }, [selectedGenre, searchTerm, sortBy]);

  // Memoize genre counts
  const genreCounts = useMemo(() => {
    return genres.map(genre =>
      genre === 'all'
        ? ethiopianMovies.length
        : ethiopianMovies.filter(m => m.genre === genre).length
    );
  }, [genres]);

  const toggleWatchlist = (movieId) => {
    setWatchlist(prev =>
      prev.includes(movieId)
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  const isInWatchlist = (movieId) => watchlist.includes(movieId);

  return (
    <>
      <Head>
        <title>Cinematch Ethiopia - Ethiopian Movies & Cinema</title>
        <meta name="description" content="Discover 50+ Ethiopian films and match with users who love Ethiopian cinema" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.container}>
        <header className={styles.header}>
          <nav className={styles.navbar}>
            <div className={styles.logo}>🎬 Cinematch Ethiopia</div>
            <ul className={styles.navLinks}>
              <li><a href="#home">Home</a></li>
              <li><a href="#movies">Movies ({ethiopianMovies.length}+)</a></li>
              <li><a href="#match">Match</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#watchlist" className={styles.watchlistLink}>📋 Watchlist ({watchlist.length})</a></li>
            </ul>
          </nav>
        </header>

        <main className={styles.main}>
          <section className={styles.hero}>
            <h1>Cinematch Ethiopia</h1>
            <p>Discover 50+ Ethiopian films and connect with fellow film enthusiasts worldwide</p>
            <button className={styles.cta} onClick={() => document.getElementById('movies').scrollIntoView({ behavior: 'smooth' })}>
              Explore Movies
            </button>
          </section>

          <section className={styles.ethiopianSection} id="movies">
            <h2>Ethiopian Films Collection</h2>
            <p className={styles.subtitle}>Browse {ethiopianMovies.length} curated Ethiopian and Ethiopia-centered films</p>

            {/* Search Bar */}
            <div className={styles.searchContainer}>
              <input
                type="text"
                placeholder="Search by title, director, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* Genre Filter */}
            <div className={styles.genreFilter}>
              {genres.map((genre, index) => (
                <button
                  key={genre}
                  className={`${styles.filterBtn} ${selectedGenre === genre ? styles.active : ''}`}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre.charAt(0).toUpperCase() + genre.slice(1)} ({genreCounts[index]})
                </button>
              ))}
            </div>

            {/* Sort Options */}
            <div className={styles.sortContainer}>
              <label htmlFor="sortSelect">Sort by:</label>
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="title">Title (A-Z)</option>
                <option value="year">Year (Newest First)</option>
                <option value="director">Director (A-Z)</option>
              </select>
            </div>

            {/* Results Count */}
            <p className={styles.resultsCount}>
              {filteredMovies.length === 0
                ? 'No movies found'
                : `Showing ${filteredMovies.length} of ${ethiopianMovies.length} films`}
            </p>

            {/* Movies Grid */}
            <div className={styles.moviesGrid}>
              {filteredMovies.length > 0 ? (
                filteredMovies.map((movie) => (
                  <div key={movie.id} className={styles.movieCard}>
                    <div className={styles.movieImage}>{movie.image}</div>
                    <h3>{movie.title}</h3>
                    <p className={styles.director}>Dir. {movie.director}</p>
                    <p className={styles.year}>{movie.year}</p>
                    <span className={styles.genre}>{movie.genre}</span>
                    <p className={styles.description}>{movie.description}</p>
                    <button
                      className={`${styles.addBtn} ${isInWatchlist(movie.id) ? styles.addedBtn : ''}`}
                      onClick={() => toggleWatchlist(movie.id)}
                    >
                      {isInWatchlist(movie.id) ? '✓ In Watchlist' : '+ Add to Watchlist'}
                    </button>
                  </div>
                ))
              ) : (
                <div className={styles.noResults}>
                  <p>No movies match your search or filters.</p>
                  <p>Try adjusting your search terms or filters.</p>
                </div>
              )}
            </div>
          </section>

          {/* Watchlist Section */}
          {watchlist.length > 0 && (
            <section className={styles.watchlistSection} id="watchlist">
              <h2>Your Watchlist</h2>
              <p className={styles.subtitle}>{watchlist.length} films saved</p>
              <div className={styles.moviesGrid}>
                {ethiopianMovies
                  .filter(movie => isInWatchlist(movie.id))
                  .map((movie) => (
                    <div key={movie.id} className={styles.movieCard}>
                      <div className={styles.movieImage}>{movie.image}</div>
                      <h3>{movie.title}</h3>
                      <p className={styles.director}>Dir. {movie.director}</p>
                      <p className={styles.year}>{movie.year}</p>
                      <span className={styles.genre}>{movie.genre}</span>
                      <p className={styles.description}>{movie.description}</p>
                      <button
                        className={styles.removeBtn}
                        onClick={() => toggleWatchlist(movie.id)}
                      >
                        ✕ Remove from Watchlist
                      </button>
                    </div>
                  ))}
              </div>
            </section>
          )}

          <section className={styles.features}>
            <h2>Why Cinematch Ethiopia?</h2>
            <div className={styles.featureGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>🎥</div>
                <h3>50+ Ethiopian Films</h3>
                <p>Curated collection of acclaimed Ethiopian and Ethiopia-based cinema</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>👥</div>
                <h3>Match with Fans</h3>
                <p>Connect with other Ethiopian film enthusiasts worldwide</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>⭐</div>
                <h3>Recommendations</h3>
                <p>Get personalized suggestions based on your film preferences</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>📚</div>
                <h3>Film History</h3>
                <p>Learn about Ethiopian cinema history and cultural significance</p>
              </div>
            </div>
          </section>

          <section className={styles.about} id="about">
            <h2>About Ethiopian Cinema</h2>
            <p>
              Ethiopian cinema has a rich history spanning decades, producing powerful stories that reflect
              the country's culture, struggles, and triumphs. Pioneers like Haile Gerima revolutionized African
              cinema, while contemporary filmmakers continue to bring Ethiopian narratives to the world stage.
            </p>
            <p>
              From historical epics to modern dramas, from documentaries to romantic comedies—Ethiopian cinema
              encompasses diverse genres and voices. Cinematch Ethiopia celebrates this heritage by providing a
              platform for fans to discover, discuss, and connect over these remarkable films.
            </p>
            <div className={styles.statsBox}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>{ethiopianMovies.length}+</div>
                <div className={styles.statLabel}>Films</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>{genres.length - 1}</div>
                <div className={styles.statLabel}>Genres</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>🌍</div>
                <div className={styles.statLabel}>Global Community</div>
              </div>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <p>&copy; 2024 Cinematch Ethiopia. All rights reserved.</p>
          <p>Celebrating Ethiopian Cinema 🇪🇹 | Connecting Film Lovers Worldwide 🎬</p>
        </footer>
      </div>
    </>
  );
}
