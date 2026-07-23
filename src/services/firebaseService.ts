import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc, deleteDoc, getDocs, collection } from 'firebase/firestore';
import { getDatabase, ref, set, get, remove } from 'firebase/database';
import { getAuth } from 'firebase/auth';
import type { Movie } from './omdbMovieService';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREABSE_DATABASE_URL || import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore & Realtime DB
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Helper to clean movie object to plain JSON without undefined values
function sanitizeMovie(movie: Movie): Movie {
  return {
    Title: movie.Title || '',
    Year: movie.Year || '',
    imdbID: String(movie.imdbID).trim(),
    Type: movie.Type || 'movie',
    Poster: movie.Poster || 'N/A',
  };
}

// LocalStorage fallback helpers
const LOCAL_FAVS_KEY = (userId: string) => `favourites_${userId}`;

function getLocalFavourites(userId: string): Movie[] {
  try {
    const data = localStorage.getItem(LOCAL_FAVS_KEY(userId));
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveLocalFavourite(userId: string, movie: Movie): void {
  try {
    const list = getLocalFavourites(userId);
    const exists = list.some((m) => m.imdbID === movie.imdbID);
    if (!exists) {
      list.push(movie);
      localStorage.setItem(LOCAL_FAVS_KEY(userId), JSON.stringify(list));
    }
  } catch { }
}

function removeLocalFavourite(userId: string, imdbID: string): void {
  try {
    const list = getLocalFavourites(userId).filter((m) => m.imdbID !== imdbID);
    localStorage.setItem(LOCAL_FAVS_KEY(userId), JSON.stringify(list));
  } catch { }
}

/**
 * Adds a movie to user's favourites.
 * Tries Firestore first; falls back to Realtime Database & LocalStorage if permissions fail.
 */
export async function addFavourite(userId: string, movie: Movie): Promise<void> {
  if (!userId || !userId.trim()) {
    throw new Error('User ID is required to add a favourite movie.');
  }

  if (!movie || !movie.imdbID) {
    throw new Error('Movie must have a valid imdbID to be added to favourites.');
  }

  const cleanMovie = sanitizeMovie(movie);

  // 1. Try Firestore
  try {
    const docRef = doc(db, 'users', userId, 'favourites', cleanMovie.imdbID);
    await setDoc(docRef, cleanMovie);
    saveLocalFavourite(userId, cleanMovie);
    return;
  } catch (firestoreError: any) {
    console.warn('[addFavourite] Firestore error, trying Realtime Database:', firestoreError?.message);
  }

  // 2. Try Realtime DB
  try {
    const dbRef = ref(rtdb, `users/${userId}/favourites/${cleanMovie.imdbID}`);
    await set(dbRef, cleanMovie);
    saveLocalFavourite(userId, cleanMovie);
    return;
  } catch (rtdbError: any) {
    console.warn('[addFavourite] Realtime DB error, falling back to LocalStorage:', rtdbError?.message);
  }

  // 3. Fallback to LocalStorage
  saveLocalFavourite(userId, cleanMovie);
}

/**
 * Removes a movie from user's favourites.
 */
export async function removeFavourite(userId: string, imdbID: string): Promise<void> {
  if (!userId || !userId.trim()) {
    throw new Error('User ID is required to remove a favourite movie.');
  }

  if (!imdbID || !imdbID.trim()) {
    throw new Error('A valid imdbID is required to remove a movie from favourites.');
  }

  const targetId = imdbID.trim();
  removeLocalFavourite(userId, targetId);

  // Firestore delete
  try {
    const docRef = doc(db, 'users', userId, 'favourites', targetId);
    await deleteDoc(docRef);
  } catch { }

  // Realtime DB delete
  try {
    const dbRef = ref(rtdb, `users/${userId}/favourites/${targetId}`);
    await remove(dbRef);
  } catch { }
}

/**
 * Retrieves all favourite movies for a user.
 */
export async function getFavourites(userId: string): Promise<Movie[]> {
  if (!userId || !userId.trim()) {
    throw new Error('User ID is required to retrieve favourites.');
  }

  // Try Firestore
  try {
    const favouritesRef = collection(db, 'users', userId, 'favourites');
    const querySnapshot = await getDocs(favouritesRef);
    const movies: Movie[] = [];
    querySnapshot.forEach((docSnap) => {
      movies.push(sanitizeMovie(docSnap.data() as Movie));
    });
    if (movies.length > 0) {
      return movies;
    }
  } catch (firestoreError: any) {
    console.warn('[getFavourites] Firestore error, trying Realtime DB:', firestoreError?.message);
  }

  // Try Realtime DB
  try {
    const dbRef = ref(rtdb, `users/${userId}/favourites`);
    const snapshot = await get(dbRef);
    if (snapshot.exists()) {
      const data = snapshot.val();
      const movies: Movie[] = Object.values(data).map((item: any) => sanitizeMovie(item));
      if (movies.length > 0) {
        return movies;
      }
    }
  } catch (rtdbError: any) {
    console.warn('[getFavourites] Realtime DB error, falling back to LocalStorage:', rtdbError?.message);
  }

  // Fallback to LocalStorage
  return getLocalFavourites(userId);
}
