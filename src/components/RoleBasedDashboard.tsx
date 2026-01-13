import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AdminDashboard } from './AdminDashboard';
import { TreasurerDashboard } from './TreasurerDashboard';
import { PastorDashboard } from './PastorDashboard';
import { SecretaryDashboard } from './SecretaryDashboard';
import { MemberDashboard } from './MemberDashboard';
import { GuestDashboard } from './GuestDashboard';
import { InventoryDashboard } from './InventoryDashboard';
import { AttendanceTakerDashboard } from './AttendanceTakerDashboard';
export function RoleBasedDashboard() {
  const {
    user
  } = useAuth();
  if (!user) return null;
  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'treasurer':
      return <TreasurerDashboard />;
    case 'pastor':
      return <PastorDashboard />;
    case 'secretary':
      return <SecretaryDashboard />;
    case 'member':
      return <MemberDashboard />;
    case 'guest':
      return <GuestDashboard />;
    case 'inventory_manager':
      return <InventoryDashboard />;
    case 'attendance_taker':
      return <AttendanceTakerDashboard />;
    default:
      return null;
  }
}