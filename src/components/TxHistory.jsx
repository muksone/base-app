import { useState, useCallback } from 'react'
import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'

/**
 * Lightweight in-session transaction log.
 * Listens to useSendTransaction events surfaced by the parent and records
 * each hash with its status (pending → confirmed / failed).
 */
export function TxHistory({ txList }) {
  if (txList.length === 0) return null

  return (
    <div className="card">
      <h2>Recent Transactions</h2>
      <ul className="tx-list">
        {txList.map(({ hash, status }) => (
          <li key={hash} className="tx-item">
            <span className={`tx-status-dot ${status}`} />
            <a
              href={`https://basescan.org/tx/${hash}`}
              target="_blank"
              rel="noreferrer"
              className="tx-hash"
            >
              {hash.slice(0, 10)}…{hash.slice(-8)}
            </a>
            <span className={`tx-badge tx-badge-${status}`}>
              {status === 'pending' ? 'Pending' : status === 'confirmed' ? 'Confirmed' : 'Failed'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Hook that maintains a session-level list of submitted transactions.
 * Returns { txList, recordTx, updateTx }.
 */
export function useTxHistory() {
  const [txList, setTxList] = useState([])

  const recordTx = useCallback((hash) => {
    setTxList(prev => [{ hash, status: 'pending' }, ...prev].slice(0, 10))
  }, [])

  const updateTx = useCallback((hash, status) => {
    setTxList(prev => prev.map(tx => tx.hash === hash ? { ...tx, status } : tx))
  }, [])

  return { txList, recordTx, updateTx }
}
