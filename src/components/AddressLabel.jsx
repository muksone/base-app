import { useEnsName } from 'wagmi'
import { mainnet } from 'wagmi/chains'

/**
 * Resolves an ENS name for the given address on mainnet.
 * Falls back to a truncated hex address.
 */
export function AddressLabel({ address }) {
  const { data: ensName } = useEnsName({
    address,
    chainId: mainnet.id,
    query: { enabled: !!address },
  })

  if (!address) return null

  const short = `${address.slice(0, 6)}…${address.slice(-4)}`

  return (
    <span className="address-label" title={address}>
      {ensName ?? short}
    </span>
  )
}
