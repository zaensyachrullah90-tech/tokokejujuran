import React from 'react';
import AdminSidebar from './AdminSidebar';
import AnalisaTab from './AnalisaTab';
import PendapatanTab from './PendapatanTab';
import BarangTab from './BarangTab';
import AuditTab from './AuditTab';
import MutasiTab from './MutasiTab';
import PengaturanTab from './PengaturanTab';

export default function AdminDashboard(props) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row relative w-full overflow-hidden">
      <AdminSidebar
        adminTab={props.adminTab}
        setAdminTab={props.setAdminTab}
        setEditingId={props.setEditingId}
        setShowAddForm={props.setShowAddForm}
        renderLogo={props.renderLogo}
        onLogout={props.onLogout}
      />
      <main className="flex-1 p-4 md:p-10 overflow-y-auto w-full max-w-7xl mx-auto">
        {props.adminTab === 'analisa' && <AnalisaTab {...props} />}
        {props.adminTab === 'pendapatan' && <PendapatanTab {...props} />}
        {props.adminTab === 'barang' && <BarangTab {...props} />}
        {props.adminTab === 'audit' && <AuditTab {...props} />}
        {props.adminTab === 'mutasi' && <MutasiTab {...props} />}
        {props.adminTab === 'pengaturan' && <PengaturanTab {...props} />}
      </main>
    </div>
  );
}