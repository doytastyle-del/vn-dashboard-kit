import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import TrangTongQuan from './demo/TrangTongQuan';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* lg:p-6 = 1.5rem trên + dưới → khớp KHUNG_TRANG (100dvh − 3rem) để trang vừa đúng 1 màn */}
    <main className="p-3 lg:p-6 max-w-none">
      <TrangTongQuan />
    </main>
  </React.StrictMode>,
);
