import type { UserConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/

export default {
    plugins: [
        react(),
        tsconfigPaths()
    ]
} satisfies UserConfig;
