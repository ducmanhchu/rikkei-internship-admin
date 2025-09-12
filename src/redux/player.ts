import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Song } from "../services/types.js";

export interface PlayerState {
  readonly playing: boolean;
  readonly current: Song | null;
}

export const playerSlice = createSlice({
  name: "player",
  initialState: {
    playing: false,
    current: null,
  } satisfies PlayerState as PlayerState,
  reducers: {
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.playing = action.payload;
    },
    setCurrent: (state, action: PayloadAction<Song | null>) => {
      state.current = action.payload;
    },
    clear: (state) => {
      state.current = null;
      state.playing = false;
    }
  },
  selectors: {
    playing: (state) => state.playing,
    current: (state) => state.current,
  },
});
