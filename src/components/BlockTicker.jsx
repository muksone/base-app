import { useBlockNumber } from '../hooks/useBlockNumber'

/**
 * Displays the current L2 block number with a live pulse indicator.
 */
export function BlockTicker() {
  const { blockNumber, isLoading } = useBlockNumber()

  return (
    <div className="block-ticker">
      <span className="pulse-dot" />
      <span className="block-label">Block</span>
      <span className="block-number">
        {isLoading || blockNumber == null ? '…' : blockNumber.toLocaleString()}
      </span>
    </div>
  )
}
