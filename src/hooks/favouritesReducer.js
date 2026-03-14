export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE": {
      const next = new Set(state);
      if (next.has(action.payload)) {
        next.delete(action.payload);
      } else {
        next.add(action.payload);
      }
      return next;
    }

    default:
      return state;
  }
};

export const LOCALSTORAGE_KEY = "photo_gallery_favourites";

export const loadFavourites = () => {
  try {
    const raw = localStorage.getItem(LOCALSTORAGE_KEY);
    return new Set(JSON.parse(raw) || []);
  } catch {
    return new Set();
  }
};

export const saveFavourites = (favouritesSet) => {
  try {
    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify([...favouritesSet]));
  } catch {
    console.warn("Could not save favourites to localStorage.");
  }
};
