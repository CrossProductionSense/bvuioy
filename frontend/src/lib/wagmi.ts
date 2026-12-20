// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createConfig, http, injected } from "wagmi";
import { hyperEvmTestnet, robinhoodTestnet } from "@/lib/chains";

export const wagmiConfig = createConfig({
  chains: [hyperEvmTestnet, robinhoodTestnet],
  connectors: [injected()],
  transports: {
    [hyperEvmTestnet.id]: http(),
    [robinhoodTestnet.id]: http(),
  },
  ssr: true,
});