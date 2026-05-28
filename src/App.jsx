import { BlockTicker } from './components/BlockTicker'
import { SendEth } from './components/SendEth'
import { NetworkStats } from './components/NetworkStats'
import { TxHistory, useTxHistory } from './components/TxHistory'
import { AddressLabel } from './components/AddressLabel'
import { useAccount, useBalance, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi'
import { base, baseSepolia } from 'wagmi/chains'
import { formatEther } from 'viem'

function App() {
  const { address, isConnected, connector } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()
  const { txList, recordTx, updateTx } = useTxHistory()

  const { data: balance } = useBalance({
    address,
    query: { enabled: !!address },
  })

  const isBase = chainId === base.id
  const isBaseSepolia = chainId === baseSepolia.id
  const isOnBase = isBase || isBaseSepolia

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <svg width="32" height="32" viewBox="0 0 111 111" fill="none">
            <path d="M54.921 110.034C85.359 110.034 110.034 85.361 110.034 54.921C110.034 24.48 85.359 -0.193359 54.921 -0.193359C26.0432 -0.193359 2.35281 22.1738 0 50.5576H72.8467V59.2843H0C2.35281 87.668 26.0432 110.034 54.921 110.034Z" fill="#0052FF"/>
          </svg>
          <span>Base App</span>
        </div>
        <BlockTicker />
        {isConnected && (
          <button className="btn btn-outline" onClick={() => disconnect()}>
            Disconnect
          </button>
        )}
      </header>

      <main className="main">
        {!isConnected ? (
          <div className="connect-section">
            <h1>Welcome to Base</h1>
            <p>Connect your wallet to get started on Base — the secure, low-cost, developer-friendly Ethereum L2.</p>
            <div className="connectors">
              {connectors.map((c) => (
                <button
                  key={c.id}
                  className="btn btn-primary"
                  onClick={() => connect({ connector: c })}
                  disabled={isPending}
                >
                  {isPending ? 'Connecting...' : `Connect with ${c.name}`}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="wallet-section">
            <div className="card">
              <div className="card-header">
                <h2>Wallet</h2>
                <span className={`badge ${isOnBase ? 'badge-success' : 'badge-warning'}`}>
                  {isBase ? 'Base Mainnet' : isBaseSepolia ? 'Base Sepolia' : 'Wrong Network'}
                </span>
              </div>

              <div className="info-row">
                <span className="label">Address</span>
                <span className="value mono">
                  <AddressLabel address={address} />
                </span>
              </div>

              <div className="info-row">
                <span className="label">Balance</span>
                <span className="value">
                  {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ${balance.symbol}` : '—'}
                </span>
              </div>

              <div className="info-row">
                <span className="label">Connected via</span>
                <span className="value">{connector?.name}</span>
              </div>

              {!isOnBase && (
                <div className="switch-network">
                  <p>Switch to Base to continue:</p>
                  <div className="network-buttons">
                    <button className="btn btn-primary" onClick={() => switchChain({ chainId: base.id })}>
                      Base Mainnet
                    </button>
                    <button className="btn btn-outline" onClick={() => switchChain({ chainId: baseSepolia.id })}>
                      Base Sepolia
                    </button>
                  </div>
                </div>
              )}
            </div>

            <NetworkStats />

            {isOnBase && (
              <div className="card">
                <h2>Quick Links</h2>
                <div className="links">
                  <a href="https://bridge.base.org" target="_blank" rel="noreferrer" className="link-card">
                    <span className="link-icon">🌉</span>
                    <div>
                      <strong>Bridge</strong>
                      <p>Bridge ETH to Base</p>
                    </div>
                  </a>
                  <a href="https://basescan.org" target="_blank" rel="noreferrer" className="link-card">
                    <span className="link-icon">🔍</span>
                    <div>
                      <strong>Explorer</strong>
                      <p>View transactions on Basescan</p>
                    </div>
                  </a>
                  <a href="https://docs.base.org" target="_blank" rel="noreferrer" className="link-card">
                    <span className="link-icon">📚</span>
                    <div>
                      <strong>Docs</strong>
                      <p>Build on Base</p>
                    </div>
                  </a>
                </div>
              </div>
            )}
          </div>

          {isOnBase && <SendEth onTx={recordTx} onTxUpdate={updateTx} />}
          {txList.length > 0 && <TxHistory txList={txList} />}
        )}
      </main>
    </div>
  )
}

export default App
