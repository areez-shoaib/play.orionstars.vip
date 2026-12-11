import React, { useEffect, useRef } from 'react';
import './credit-modal.css';

export default function CreditModal({ onClose }) {
  const confirm = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    confirm.current?.focus();
    const handleKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') { event.preventDefault(); confirm.current?.focus(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => { document.removeEventListener('keydown', handleKey); previous?.focus(); };
  }, [onClose]);
  return <div className="credit-modal-backdrop"><section className="credit-modal" role="alertdialog" aria-modal="true" aria-labelledby="insufficient-credit-message"><p id="insufficient-credit-message">Your account's credit is insufficient</p><button ref={confirm} onClick={onClose}>OK</button></section></div>;
}
