import React from 'react';
import ReactDOM from 'react-dom';
import { Modal, Button } from 'antd';

function SuccessModal() {
  const handleSuccess = () => {
    const modal = Modal.success({
      title: 'This is a notification message',
      content: 'Sent successfully',
    });
    setTimeout(() => modal.destroy(), 1000);
  };

  return (
    <Button onClick={handleSuccess}>Success</Button>
  );
}

ReactDOM.render(
  <SuccessModal />,
  document.getElementById('root')
);
