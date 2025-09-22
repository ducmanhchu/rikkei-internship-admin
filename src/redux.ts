import { combineSlices, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, useStore } from "react-redux";
import { slice as musicPlayerSlice } from "@app/feature/music-player/redux";
import { slice as authSlice } from "@app/feature/auth/redux";

export const store = configureStore({
    reducer: combineSlices(
        authSlice,
        musicPlayerSlice
    ),
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();
