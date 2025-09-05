import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { mockService } from "../services/admin";

/**
 * @typedef {{
 *   content: import("../services/admin").Genre[],
 *   lastQuery: import("../services/admin").GenreQueryOptions
 * }} GenresState
 * @type GenresState
 */
const initialState = {
  content: [],
  lastQuery: {
    keyword: "",
    sort: false
  }
};

export const queryGenres = createAsyncThunk("genres/query", async (/** @type {import("../services/admin").GenreQueryOptions} */ query) => ({
  content: await mockService.queryGenres(query),
  query
}));

export const genresSlice = createSlice({
  name: "genres",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(queryGenres.fulfilled, (state, action) => {
      state.lastQuery = action.payload.query;
      state.content = action.payload.content;
    });
  },
  selectors: {
    content: state => state.content,
    lastQuery: state => state.lastQuery,
    genreById: (state, id) => state.content.find(g => g.id == id)
  }
});