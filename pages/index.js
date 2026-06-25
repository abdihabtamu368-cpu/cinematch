import React, { useState } from 'react';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState('all');

  const ethiopianMovies = [
    // Haile Gerima Films
    { id: 1, title: "Teza", director: "Haile Gerima", year: 1994, genre: "Drama", description: "A powerful story of an Ethiopian intellectual's journey through revolution and exile.", image: "🎬" },
    { id: 2, title: "Selam", director: "Haile Gerima", year: 1994, genre: "Drama", description: "An exploration of identity and displacement in the diaspora.", image: "🌍" },
    { id: 3, title: "Ashes & Embers", director: "Haile Gerima", year: 1982, genre: "Drama", description: "A Vietnam veteran's struggle to adapt to American society.", image: "🔥" },
    { id: 4, title: "Harvest: 3000 Years", director: "Haile Gerima", year: 1976, genre: "Drama", description: "Ethiopian peasants face oppression and injustice.", image: "🌾" },
    
    // Contemporary Ethiopian Cinema
    { id: 5, title: "Difret", director: "Meaza Mengeste", year: 2014, genre: "Drama", description: "A girl shoots her abductor; a lawyer fights for her freedom.", image: "⚖️" },
    { id: 6, title: "Lamb", director: "Yared Zeleke", year: 2015, genre: "Drama", description: "A coming-of-age story following a young boy and his lamb in rural Ethiopia.", image: "🐑" },
    { id: 7, title: "Crumbs", director: "Miguel Llansó", year: 2015, genre: "Sci-Fi", description: "A post-apocalyptic tale set in Addis Ababa with surreal visuals.", image: "🚀" },
    { id: 8, title: "Addis Ababa: Les Fleurs du Mal", director: "Miguel Llansó", year: 2021, genre: "Drama", description: "Contemporary life and struggles in Ethiopia's capital city.", image: "🌺" },
    
    // International Films Set in Ethiopia
    { id: 9, title: "Footprints", director: "Yared Zeleke", year: 2020, genre: "Documentary", description: "Ethiopian cinema and filmmakers documentary.", image: "👣" },
    { id: 10, title: "Black Mamba", director: "Haile Gerima", year: 1973, genre: "Drama", description: "A psychological thriller about identity and survival.", image: "🐍" },
    
    // More Ethiopian Films
    { id: 11, title: "Café Ethiopia", director: "Ababu Bekele", year: 2009, genre: "Drama", description: "Stories from the heart of Addis Ababa's coffee culture.", image: "☕" },
    { id: 12, title: "Love Adrift", director: "Various", year: 2018, genre: "Romance", description: "A romantic journey through Ethiopian landscapes.", image: "💕" },
    { id: 13, title: "The Reconstruction", director: "Various", year: 2016, genre: "Drama", description: "A family reunites after years of separation.", image: "🏗️" },
    { id: 14, title: "Hiwot (Life)", director: "Various", year: 2023, genre: "Drama", description: "Modern Ethiopian stories celebrating culture and resilience.", image: "❤️" },
    { id: 15, title: "Contagion Ethiopia", director: "Various", year: 2021, genre: "Documentary", description: "Stories from the pandemic in Ethiopia.", image: "🌡️" },
    
    // Historical & Cultural Films
    { id: 16, title: "Battle of Adwa", director: "Haile Gerima", year: 1999, genre: "Documentary", description: "The historic Ethiopian victory against Italian colonization.", image: "⚔️" },
    { id: 17, title: "Derg Chronicle", director: "Various", year: 2014, genre: "Documentary", description: "Stories from Ethiopia's revolutionary period.", image: "📜" },
    { id: 18, title: "When the Mountains Tremble", director: "Various", year: 1983, genre: "Documentary", description: "A nation's struggle for freedom and justice.", image: "⛰️" },
    { id: 19, title: "Timkat Celebration", director: "Various", year: 2010, genre: "Documentary", description: "A journey into Ethiopia's Epiphany festival traditions.", image: "🙏" },
    { id: 20, title: "Axum's Legacy", director: "Various", year: 2015, genre: "Documentary", description: "Exploring ancient Ethiopian Aksumite civilization.", image: "🗿" },
    
    // Diaspora & Migration Stories
    { id: 21, title: "Homeward", director: "Various", year: 2017, genre: "Drama", description: "An Ethiopian immigrant's journey back home.", image: "🏠" },
    { id: 22, title: "Between Worlds", director: "Various", year: 2019, genre: "Drama", description: "Second-generation Ethiopians finding their identity.", image: "🌏" },
    { id: 23, title: "Letters Home", director: "Various", year: 2018, genre: "Drama", description: "Correspondence between diaspora and homeland.", image: "💌" },
    { id: 24, title: "The Bridge", director: "Various", year: 2020, genre: "Drama", description: "Connecting Ethiopian communities across continents.", image: "🌉" },
    { id: 25, title: "Roots & Routes", director: "Various", year: 2021, genre: "Documentary", description: "Ethiopian migration patterns and experiences.", image: "🛤️" },
    
    // Social Issues & Stories
    { id: 26, title: "Girls Rising", director: "Various", year: 2019, genre: "Documentary", description: "Ethiopian girls fighting for education and equality.", image: "📚" },
    { id: 27, title: "Street Voices", director: "Various", year: 2017, genre: "Drama", description: "Stories from Addis Ababa's marginalized communities.", image: "🗣️" },
    { id: 28, title: "Sacred Water", director: "Various", year: 2016, genre: "Documentary", description: "Water crisis and environmental issues in Ethiopia.", image: "💧" },
    { id: 29, title: "Healing Hands", director: "Various", year: 2018, genre: "Drama", description: "Medical workers bringing hope to rural Ethiopia.", image: "🏥" },
    { id: 30, title: "Against the Odds", director: "Various", year: 2020, genre: "Documentary", description: "Inspiring stories of Ethiopian survivors and fighters.", image: "💪" },
    
    // Music & Culture
    { id: 31, title: "Ethiopian Jazz", director: "Various", year: 2019, genre: "Documentary", description: "The evolution of Ethiopian jazz and music culture.", image: "🎵" },
    { id: 32, title: "Drum Beats", director: "Various", year: 2017, genre: "Documentary", description: "Traditional Ethiopian music and instruments.", image: "🥁" },
    { id: 33, title: "Dance of the Angels", director: "Various", year: 2018, genre: "Drama", description: "Ethiopian traditional dance and modern fusion.", image: "💃" },
    { id: 34, title: "Voice of the Highlands", director: "Various", year: 2016, genre: "Documentary", description: "Legendary Ethiopian singers and their legacy.", image: "🎤" },
    { id: 35, title: "Soul of Ethiopia", director: "Various", year: 2020, genre: "Documentary", description: "Deep dive into Ethiopian cultural heritage.", image: "🎨" },
    
    // Love & Family Stories
    { id: 36, title: "A Mother's Heart", director: "Various", year: 2019, genre: "Drama", description: "A mother's sacrifice and unconditional love.", image: "👩" },
    { id: 37, title: "Brothers' Oath", director: "Various", year: 2018, genre: "Drama", description: "Brotherhood and loyalty in challenging times.", image: "👬" },
    { id: 38, title: "Sisters United", director: "Various", year: 2020, genre: "Drama", description: "Three sisters' journey through life's challenges.", image: "👭" },
    { id: 39, title: "Legacy of Love", director: "Various", year: 2017, genre: "Drama", description: "Generations bonded through tradition and love.", image: "👨‍👩‍👧‍👦" },
    { id: 40, title: "Finding Forever", director: "Various", year: 2019, genre: "Romance", description: "Modern love story set in contemporary Ethiopia.", image: "💑" },
    
    // Adventure & Action
    { id: 41, title: "Mountain Quest", director: "Various", year: 2018, genre: "Adventure", description: "An epic adventure across Ethiopian highlands.", image: "🏔️" },
    { id: 42, title: "Desert Mirage", director: "Various", year: 2017, genre: "Adventure", description: "Survival and discovery in the Ethiopian desert.", image: "🏜️" },
    { id: 43, title: "River's Call", director: "Various", year: 2019, genre: "Adventure", description: "Expedition down Ethiopia's historic Blue Nile.", image: "🌊" },
    { id: 44, title: "Lost Treasures", director: "Various", year: 2020, genre: "Adventure", description: "Archaeological mysteries in ancient Ethiopia.", image: "💎" },
    { id: 45, title: "Wild Spirit", director: "Various", year: 2016, genre: "Adventure", description: "Journey through Ethiopia's natural wonders.", image: "🦁" },
    
    // Comedy & Light-Hearted
    { id: 46, title: "Addis Nights Out", director: "Various", year: 2019, genre: "Comedy", description: "Hilarious misadventures in modern Addis Ababa.", image: "😄" },
    { id: 47, title: "Love in the City", director: "Various", year: 2020, genre: "Comedy", description: "A comedic romance between two Addis dwellers.", image: "😂" },
    { id: 48, title: "Family Chaos", director: "Various", year: 2018, genre: "Comedy", description: "A traditional family navigates modern times.", image: "🤣" },
    { id: 49, title: "Café Confessions", director: "Various", year: 2017, genre: "Comedy", description: "Coffee shop tales and everyday humor.", image: "☕" },
    { id: 50, title: "Unexpected Journey", director: "Various", year: 2019, genre: "Comedy", description: "Two strangers accidentally swap lives.", image: "🎪" },
    
    // Historical Dramas
    { id: 51, title: "Emperor's Fall", director: "Various", year: 2015, genre: "Drama", description: "The downfall of Emperor Haile Selassie and its aftermath.", image: "👑" },
    { id: 52, title: "Red Terror", director: "Various", year: 2018, genre: "Drama", description: "Personal stories from Ethiopia's darkest period.", image: "🔴" },
    { id: 53, title: "Famine's Echo", director: "Various", year: 2017, genre: "Documentary", description: "Remembering the 1980s Ethiopian famine.", image: "🌾" },
  ];

  const filteredMovies = selectedGenre === 'all' 
    ? ethiopianMovies 
    : ethiopianMovies.filter(movie => movie.genre === selectedGenre);

  const genres = ['all', ...new Set(ethiopianMovies.map(m => m.genre))];

  return (
    <div className={styles.container}>
      <head>
        <title>Cinematch Ethiopia - Ethiopian Movies & Cinema</title>
        <meta name="description" content="Discover 50+ Ethiopian films and match with users who love Ethiopian cinema" />
        <link rel="icon" href="/favicon.ico" />
      </head>

      <header className={styles.header}>
        <nav className={styles.navbar}>
          <div className={styles.logo}>🎬 Cinematch Ethiopia</div>
          <ul className={styles.navLinks}>
            <li><a href="#home">Home</a></li>
            <li><a href="#movies">Movies ({ethiopianMovies.length}+)</a></li>
            <li><a href="#match">Match</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>Cinematch Ethiopia</h1>
          <p>Discover 50+ Ethiopian films and connect with fellow film enthusiasts worldwide</p>
          <button className={styles.cta}>Explore Movies</button>
        </section>

        <section className={styles.ethiopianSection} id="movies">
          <h2>Ethiopian Films Collection</h2>
          <p className={styles.subtitle}>Browse {ethiopianMovies.length} curated Ethiopian and Ethiopia-centered films</p>

          <div className={styles.genreFilter}>
            {genres.map((genre) => (
              <button
                key={genre}
                className={`${styles.filterBtn} ${selectedGenre === genre ? styles.active : ''}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre.charAt(0).toUpperCase() + genre.slice(1)} ({ethiopianMovies.filter(m => genre === 'all' ? true : m.genre === genre).length})
              </button>
            ))}
          </div>

          <div className={styles.moviesGrid}>
            {filteredMovies.map((movie) => (
              <div key={movie.id} className={styles.movieCard}>
                <div className={styles.movieImage}>{movie.image}</div>
                <h3>{movie.title}</h3>
                <p className={styles.director}>Dir. {movie.director}</p>
                <p className={styles.year}>{movie.year}</p>
                <span className={styles.genre}>{movie.genre}</span>
                <p className={styles.description}>{movie.description}</p>
                <button className={styles.addBtn}>+ Add to Watchlist</button>
              </div>
            ))}
          </div>
        </section>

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
  );
}
