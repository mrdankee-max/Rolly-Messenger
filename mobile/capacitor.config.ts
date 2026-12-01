import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.rolly.messenger",
  appName: "Rolly",
  webDir: "../apps/frontend/out",
  bundledWebRuntime: false,
  server: { androidScheme: "http" },
  android: { allowMixedContent: true },
  plugins: { StatusBar: { style: "DARK", backgroundColor: "#0e1621" }, SplashScreen: { launchShowDuration: 1200, backgroundColor: "#0e1621" } }
};

export default config;
