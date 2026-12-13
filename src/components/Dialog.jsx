import { useEffect, useRef } from 'react'
import Icon from './Icon'

export default function Dialog({ title, onClose, children }) {
  const ref = useRef(null)

  // Native dialogs handle keyboard focus and the Escape key.
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    dialog.querySelector('input, select')?.focus()
    return () => dialog.close()
  }, [])

  return (
    <dialog ref={ref} onCancel={onClose} aria-labelledby="dialog-heading">
      <div className="row">
        <h2 id="dialog-heading">{title}</h2>
        <button className="icon" aria-label="Close" onClick={onClose}><Icon name="absent" /></button>
      </div>
      {children}
    </dialog>
  )
}
