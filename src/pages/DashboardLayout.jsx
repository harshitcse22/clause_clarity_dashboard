import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import UploadModal from '@/components/upload/UploadModal';

const DashboardLayout = () => {
  const { user } = useAuth();
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  if (!user) {
    return null; // This will be handled by the auth guard
  }

  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar onUploadClick={() => setUploadModalOpen(true)} />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header />
          
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>
          </main>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadModal 
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUploadComplete={(files) => {
          console.log('Upload completed:', files);
          // Here you would typically refresh the contracts list or show a success message
        }}
      />
    </div>
  );
};

export default DashboardLayout;