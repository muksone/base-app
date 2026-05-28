import { useGasPrice } from 'wagmi'
import { formatGwei } from 'viem'

/**
 * Shows current gas price in Gwei. Base L2 gas is typically <0.01 Gwei.
 */
export function GasPrice() {
  const { data: gasPrice, isLoading } = useGasPrice({
    query: { refetchInterval: 10_000 },
  })

  const gwei = gasPrice ? parseFloat(formatGwei(gasPrice)) : null
  const level = gwei == null ? null : gwei < 0.01 ? 'low' : gwei < 0.1 ? 'medium' : 'high'
  const label = { low: '🟢 Low', medium: '🟡 Normal', high: '🔴 High' }

  return (
    <div className="info-row">
      <span className="label">Gas price</span>
      <span className="value">
        {isLoading || gwei == null
          ? '…'
          : `${gwei < 0.001 ? gwei.toExponential(2) : gwei.toFixed(4)} Gwei ${label[level]}`}
      </span>
    </div>
  )
}
