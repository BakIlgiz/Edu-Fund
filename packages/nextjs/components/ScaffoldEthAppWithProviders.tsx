"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider, lightTheme } from "@rainbow-me/rainbowkit";
import { wagmiConfig } from "~~/services/web3/wagmiConfig";

const eduFundTheme = lightTheme({
  accentColor: '#4f46e5',
  accentColorForeground: 'white',
  borderRadius: 'large',
});

const queryClient = new QueryClient();

export const ScaffoldEthAppWithProviders = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={eduFundTheme}
          appInfo={{
            appName: "EduFund",
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};