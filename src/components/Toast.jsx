import React, { useEffect } from 'react';
import * as Icons from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  // Determine standard icons based on message/type
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <Icons.CheckCircle className="toast-icon" size={18} />;
      case 'info':
        return <Icons.Info className="toast-icon" style={{ color: '#3b82f6' }} size={18} />;
      case 'warning':
        return <Icons.AlertTriangle className="toast-icon" style={{ color: '#f59e0b' }} size={18} />;
      case 'error':
        return <Icons.XCircle className="toast-icon" style={{ color: '#ef4444' }} size={18} />;
      default:
        return <Icons.CheckCircle className="toast-icon" size={18} />;
    }
  };

  return (
    <div className="toast-container">
      <div className="toast">
        {getIcon()}
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
