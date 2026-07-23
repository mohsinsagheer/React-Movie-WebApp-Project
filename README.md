# React Movie App with Firebase Authentication & User-Scoped Favourites

A React + TypeScript + Vite application featuring movie search, user-scoped favourites in Firebase Firestore, clean MVVM architecture, custom hooks, and route protection.

## Features

- **Authentication System**: Email & Password sign-up, sign-in, and sign-out built using Firebase Auth and wrapped in clean MVVM (`AuthModel.ts`, `useAuthViewModel.ts`, `AuthView.tsx`).
- **Global Auth Context**: Session restoration with `onAuthStateChanged` in `AuthContext.tsx`.
- **User-Scoped Favourites**: Store user-specific favourite movies in Firestore at `users/{userId}/favourites/{imdbID}`.
- **Route Protection**: Protected `/favourites` route with automatic redirection to `/auth` for unauthenticated users, and automatic redirection from `/auth` to `/` for authenticated users.
- **MVVM Architecture**: Strict separation of data/service calls (Model), React state/hooks (ViewModel), and UI components (View).

## Prompts Used for Development

The following prompts were used to develop and refine this application:

### Prompt 1: Authentication Model (`AuthModel.ts`)
> Import the authentication functions from authService.  
> Create and export:  
> - `register(email: string, password: string)`  
> - `login(email: string, password: string)`  
> - `logout()`  
>   
> Responsibilities:  
> - trim and normalize the email address  
> - validate that the e-mail and password are not empty  
> - validate that the password contains at least 6 characters  
> - call the corresponding authService function  
> - return the authenticated firebase user  
> - do not use react hooks  
> - do not call firebase authentication directly outside or service  
> - do not manage UI state  

### Prompt 2: Authentication ViewModel (`useAuthViewModel.ts`)
> Implement the useAuthViewModel custom hook inside `src/pages/Auth/useAuthViewModel.ts`.  
> Manage these values using `useState`:  
> - email  
> - password  
> - mode  
> - loading  
> - error  
>   
> Create these functions:  
> - `handleSubmit()`  
> - `toggleMode()`  
>   
> Requirements:  
> - `handleSubmit` should call `AuthModel.login` when mode is "login"  
> - `handleSubmit` should call `AuthModel.register` when mode is "register"  
> - clear previous errors before submitting  
> - manage the loading state  
> - store readable errors  
> - clear the password after successful authentication  
> - return all state and functions needed by AuthView  
> - do not render JSX  
> - do not call Firebase directly  
> - do not import authService directly  

### Prompt 3: Authentication View (`AuthView.tsx`)
> Implement `src/pages/Auth/AuthView.tsx`.  
> Requirements:  
> - use `useAuthViewModel`  
> - display either "Login" or "Create Account" based on the current mode  
> - add a controlled email input  
> - add a controlled password input  
> - add a submit button  
> - disable the submit button while loading  
> - display readable validation or Firebase errors  
> - add a button for switching between login and registration  
> - submit the form using `onSubmit`  
> - prevent the default browser form submission  
> - do not call Firebase directly  
> - do not import `AuthModel` or `authService`  

### Prompt 4: Global Authentication Context (`AuthContext.tsx`) & Types
> Create a global authentication context in `src/context/AuthContext.tsx`.  
> Requirements:  
> - use `onAuthStateChanged` through `authService`  
> - store the current Firebase user  
> - store an `authLoading` state while Firebase restores the session  
> - expose `user`, `authLoading`, `logout`  
> - wrap the application with `AuthProvider`  
> - unsubscribe from the authentication listener when the provider unmounts  
> - show a loading state while authentication is being initialized  
> - move types under `/types` (`AuthContextType`, `AuthProviderProps`)  

### Prompt 5: Application Routing & Protection (`App.tsx`)
> Update the application routing.  
> Requirements:  
> - add an `/auth` route that displays `AuthView`  
> - allow `HomeView` to remain publicly accessible  
> - protect the `/favourites` route  
> - when an unauthenticated user opens `/favourites`, redirect them to `/auth`  
> - when an authenticated user opens `/auth`, redirect them to `/`  
> - preserve the `Header` on every page  
> - use the `user` and `authLoading` values from `AuthContext`  
> - add logout button as well and connect it with `logout` function  

### Prompt 6: Unauthenticated Favourite Click Redirect (MVVM)
> If I am unauth and click favourite button from the home page, redirect me to the favourites page.  
> Move this to viewModel (referring to the unauthenticated favourite redirect logic in `HomeView` / `MovieCard`).  

### Prompt 7: User-Scoped Favourites Service (`firebaseService.ts`)
> Update the existing favourites service so favourites are stored under the signed-in user's profile.  
> Use this Realtime DB / Firestore structure:  
> `users/{userId}/favourites/{imdbID}`  
>   
> Update the existing functions so they receive `userId`:  
> - `addFavourite(userId: string, movie: Movie)`  
> - `removeFavourite(userId: string, imdbID: string)`  
> - `getFavourites(userId: string)`  
>   
> Requirements:  
> - use `userId` as the parent user document ID  
> - use `imdbID` as the favourite document ID  
> - preserve the existing function behaviour  
> - do not use React hooks  
> - do not access `auth.currentUser` inside the service  
> - throw a readable error when `userId` is missing  
