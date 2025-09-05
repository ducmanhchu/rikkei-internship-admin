import { configureStore } from "@reduxjs/toolkit";
import { genresSlice } from "./genres";
import { useDispatch, useSelector, useStore } from "react-redux";

export const store = configureStore({
  reducer: {
    genres: genresSlice.reducer
  }
});

/**
 * @typedef {typeof store} AppStore
 * @typedef {ReturnType<typeof store.getState>} RootState
 * @typedef {typeof store.dispatch} AppDispatch
 */

/**
 * @type {import("react-redux").UseDispatch<AppDispatch>}
 */
export const useAppDispatch = useDispatch;

/**
 * @type {import("react-redux").UseSelector<RootState>}
 */
export const useAppSelector = useSelector;

/**
 * @type {import("react-redux").UseStore<AppStore>}
 */
export const useAppStore = useStore;