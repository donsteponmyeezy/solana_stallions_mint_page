import './App.css';
import React, { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { SolflareWalletAdapter } from '@solana/wallet-adapter-solflare';
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
require('@solana/wallet-adapter-react-ui/styles.css');
const endpoint = "https://api.devnet.solana.com";
//const endpoint = "https://api.mainnet-beta.solana.com"

export default function App() {
  return (
    <div className="App">
      <Wallet/>
    </div>
  );
}

function Wallet() {
  const network = WalletAdapterNetwork.Mainnet;
  console.log(endpoint);
  const wallets = useMemo(
      () => [
          new PhantomWalletAdapter(),
          new SolflareWalletAdapter({ network }),
      ], [network]
  );
  return(
    <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
            <WalletModalProvider>
                <WalletMultiButton />
                <button className="btn">MINT</button>
            </WalletModalProvider>
        </WalletProvider>
    </ConnectionProvider>
);
}

