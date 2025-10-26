'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';

export function EduFundConnectButton() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  const handleConnect = () => {
    try {
      connect({ connector: injected() });
    } catch (error) {
      console.log('Connection error:', error);
    }
  };

  const handleDisconnect = () => {
    try {
      disconnect();
    } catch (error) {
      console.log('Disconnection error:', error);
    }
  };

  if (isConnected && address) {
    return (
      <div className="connected-wallet">
        <span className="wallet-address">
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
        <button 
          onClick={handleDisconnect}
          className="btn-outline disconnect-btn"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={handleConnect}
      className="btn-primary connect-btn"
    >
      Connect Wallet
    </button>
  );
}