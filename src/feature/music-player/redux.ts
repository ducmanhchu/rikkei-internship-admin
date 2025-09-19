import { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export interface MusicPlayerState {
    // Song progress HAS to be excluded from redux

    /**
     * Currently active song.
     */
    readonly current: MusicPlayerSong | null;

    /**
     * Whether the current song is being played.
     */
    readonly playing: boolean;
}

export interface MusicPlayerSong {
    readonly title: string | null;
    readonly artist: string | null;
    readonly album: string | null;
    readonly coverArt: string | null;
    readonly url: string;
}

const initialState: MusicPlayerState = { current: null, playing: false };

export const slice = createSlice({
    name: "music-player",
    initialState: initialState,
    reducers: {
        clear: () => ({ current: null, playing: false }),
        setPlay: (state, { payload }: PayloadAction<boolean>) => { state.playing = payload; },
        setSong: (state, { payload }: PayloadAction<MusicPlayerSong>) => { state.current = payload; }
    },
    selectors: {
        playing: state => state.playing,
        song: state => state.current
    }
});