import { useState } from 'react'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

let toastId = 0
let addToastFn: (msg: string, type: Toast['type']) => void = () => {}

export function toast(message: string, type: Toast['type'] = 'info') {
  addToastFn(message, type)
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  addToastFn = (message, type) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3500)
  }

  if (toasts.length === 0) return null

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' ? '\u2705' : t.type === 'error' ? '\u274C' : '\u2139\u{FE0F}'} {t.message}
        </div>
      ))}
    </div>
  )
}
