import { useChainId } from 'wagmi'
import { base, baseSepolia } from 'wagmi/chains'
import { GasPrice } from './GasPrice'
import { useBlockNumber } from '../hooks/useBlockNumber'

const CHAIN_NAME = { [base.id]: 'Base Mainnet', [baseSepolia.id]: 'Base Sepolia' }
const CHAIN_TPS = { [base.id]: '~2000', [baseSepolia.id]: '~2000' }

export function NetworkStats() {
  const chainId = useChainId()
  const { blockNumber } = useBlockNumber()

  return (
    <div className="card">
      <h2>Network</h2>
      <div className="info-row">
        <span className="label">Chain</span>
        <span className="value">{CHAIN_NAME[chainId] ?? `Chain ${chainId}`}</span>
      </div>
      <div className="info-row">
        <span className="label">Block</span>
        <span className="value mono">{blockNumber != null ? `#${blockNumber.toLocaleString()}` : '…'}</span>
      </div>
      <GasPrice />
      <div className="info-row">
        <span className="label">Block time</span>
        <span className="value">~2 s</span>
      </div>
      <div className="info-row">
        <span className="label">Max TPS</span>
        <span className="value">{CHAIN_TPS[chainId] ?? '—'}</span>
      </div>
    </div>
  )
}
