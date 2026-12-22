# CineSeek 🎬

A movie search app built with React and Vite.

**Live demo:** https://cineseek-zeta.vercel.app

## Features

- Search for movies
- Movie data from [TMDB](https://www.themoviedb.org/)

## Tech stack

- React
- Vite
- Appwrite (database)
- Vercel (hosting)

## Run locally

1. Clone the repository and install dependencies:

    ```bash
    git clone https://github.com/ad1tya-dewangan/CineSeek-Movie-Application.git
    cd CineSeek-Movie-Application
    npm install
    ```

2. Create a `.env.local` file in the project root:

    ```
    VITE_TMDB_API_KEY=your_tmdb_token
    VITE_APPWRITE_PROJECT_ID=your_project_id
    VITE_APPWRITE_DATABASE_ID=your_database_id
    VITE_APPWRITE_TABLE_ID=your_table_id
    ```

3. Start the development server:

    ```bash
    npm run dev
    ```

This product uses the TMDB API but is not endorsed or certified by TMDB.
