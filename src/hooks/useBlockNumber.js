import { useBlockNumber as useWagmiBlockNumber } from 'wagmi'

/**
 * Returns the latest L2 block number, refreshing every 2 seconds.
 */
export function useBlockNumber() {
  const { data, isLoading } = useWagmiBlockNumber({
    watch: true,
    query: { refetchInterval: 2_000 },
  })
  return { blockNumber: data, isLoading }
}
