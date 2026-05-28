import { useState, useEffect } from 'react'
import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, isAddress } from 'viem'

export function SendEth({ onTx, onTxUpdate }) {
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  const { sendTransaction, data: hash, isPending, reset } = useSendTransaction()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  useEffect(() => { if (hash) onTx?.(hash) }, [hash])
  useEffect(() => { if (isSuccess && hash) onTxUpdate?.(hash, 'confirmed') }, [isSuccess])

  function handleSend(e) {
    e.preventDefault()
    setError('')

    if (!isAddress(to)) {
      setError('Invalid address')
      return
    }
    let value
    try {
      value = parseEther(amount)
      if (value <= 0n) throw new Error()
    } catch {
      setError('Invalid amount')
      return
    }

    sendTransaction({ to, value })
  }

  function handleReset() {
    setTo('')
    setAmount('')
    setError('')
    reset()
  }

  if (isSuccess) {
    return (
      <div className="card">
        <h2>Send ETH</h2>
        <div className="tx-success">
          <span className="tx-icon">✅</span>
          <p>Transaction confirmed!</p>
          <a
            href={`https://basescan.org/tx/${hash}`}
            target="_blank"
            rel="noreferrer"
            className="link-plain"
          >
            View on Basescan ↗
          </a>
          <button className="btn btn-outline" style={{ marginTop: 12 }} onClick={handleReset}>
            Send another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Send ETH</h2>
      <form className="send-form" onSubmit={handleSend}>
        <div className="field">
          <label>Recipient address</label>
          <input
            className="input"
            placeholder="0x..."
            value={to}
            onChange={e => setTo(e.target.value)}
            disabled={isPending || isConfirming}
          />
        </div>
        <div className="field">
          <label>Amount (ETH)</label>
          <input
            className="input"
            placeholder="0.001"
            type="number"
            step="any"
            min="0"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            disabled={isPending || isConfirming}
          />
        </div>
        {error && <p className="field-error">{error}</p>}
        <button
          className="btn btn-primary"
          type="submit"
          disabled={isPending || isConfirming}
        >
          {isPending ? 'Confirm in wallet…' : isConfirming ? 'Confirming…' : 'Send'}
        </button>
      </form>
    </div>
  )
}
