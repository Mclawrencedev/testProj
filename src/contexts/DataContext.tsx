import { useState, createContext, useContext, ReactNode, useEffect } from 'react';
import { useAuth } from './AuthContext';
export interface Offering {
  id: string;
  userId: string;
  userName: string;
  type: string;
  amount: number;
  date: string;
  method: string;
  currency: string;
}
export interface Donation {
  id: string;
  userId: string;
  userName: string;
  projectId: string;
  projectName: string;
  amount: number;
  currency?: string;
  date: string;
  isAnonymous: boolean;
}
export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
  joinDate: string;
  avatar: string;
  role?: 'member' | 'pastor' | 'secretary' | 'treasurer' | 'admin' | 'inventory_manager';
  isSuspended?: boolean;
  suspensionReason?: string;
  suspendedBy?: string;
  suspendedDate?: string;
  suspensionEndDate?: string;
  suspensionType?: 'permanent' | 'temporary';
  isBaptized?: boolean;
  isCommittee?: boolean;
  isYouth?: boolean;
}
export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  minQuantity: number;
  category: string;
  color: string;
  history: {
    date: string;
    change: number;
    reason: string;
  }[];
}
export interface AttendanceEvent {
  id: string;
  eventName: string;
  eventType: string;
  otherEventType?: string;
  date: string;
  time: string;
  expected: number;
  actual: number | null;
  attendees: string[];
  trackingMethod: 'manual' | 'automatic';
  status: 'scheduled' | 'completed';
  createdBy: string;
  recordedBy?: string;
  attendeeRestriction?: 'all' | 'baptized' | 'committee' | 'youth';
}
export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  priority: 'high' | 'normal';
  color: string;
  createdBy: string;
  audience?: 'public' | 'baptized' | 'youths' | 'committee';
}

export interface EventVisitor {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  eventId: string;
  eventName: string;
  captureTime: string;
  captureDate: string;
  capturedBy: string;
  notes?: string;
}
export interface Visitor {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  visitDate: string;
  invitedBy?: string;
  notes?: string;
}
export interface MissionActivity {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  dueDate: string;
  status: 'active' | 'completed';
  createdBy: string;
  contributions: {
    userId: string;
    userName: string;
    amount: number;
    date: string;
  }[];
}
export interface MemberActivity {
  id: string;
  memberId: string;
  memberName: string;
  activityType: string;
  date: string;
  notes?: string;
}
export interface Project {
  id: string;
  name: string;
  location: string;
  focus: string;
  image: string;
  supporters: number;
  raised: number;
  goal: number;
  gradient: string;
}

interface DataContextType {
  offerings: Offering[];
  addOffering: (offering: Omit<Offering, 'id'>) => void;
  addBulkOfferings: (offerings: Omit<Offering, 'id'>[]) => void;
  donations: Donation[];
  addDonation: (donation: Omit<Donation, 'id'>) => void;
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'raised' | 'supporters'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  members: Member[];
  addMember: (member: Omit<Member, 'id'>) => void;
  updateMember: (id: string, member: Partial<Member>) => void;
  deleteMember: (id: string) => void;
  changeUserRole: (memberId: string, newRole: Member['role'], changedBy: string) => void;
  suspendUser: (memberId: string, reason: string, suspendedBy: string, duration?: {
    type: 'permanent' | 'temporary';
    days?: number;
  }) => void;
  unsuspendUser: (memberId: string) => void;
  inventory: InventoryItem[];
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'history'>) => void;
  updateInventoryQuantity: (id: string, change: number, reason: string) => void;
  attendanceEvents: AttendanceEvent[];
  addAttendanceEvent: (event: Omit<AttendanceEvent, 'id'>) => void;
  recordAttendance: (eventId: string, actual: number, attendees: string[], recordedBy: string) => void;
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (id: string, announcement: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  visitors: Visitor[];
  addVisitor: (visitor: Omit<Visitor, 'id'>) => void;
  eventVisitors: EventVisitor[];
  addEventVisitor: (visitor: Omit<EventVisitor, 'id'>) => void;
  updateEventVisitor: (id: string, visitor: Partial<EventVisitor>) => void;
  deleteEventVisitor: (id: string) => void;
  missionActivities: MissionActivity[];
  addMissionActivity: (activity: Omit<MissionActivity, 'id' | 'currentAmount' | 'contributions'>) => void;
  contributeToMission: (activityId: string, userId: string, userName: string, amount: number) => void;
  memberActivities: MemberActivity[];
  addMemberActivity: (activity: Omit<MemberActivity, 'id'>) => void;
  currency: 'USD' | 'ZMW';
  setCurrency: (currency: 'USD' | 'ZMW') => void;
  currencySymbol: string;
  formatAmount: (amount: number) => string;
}
const DataContext = createContext<DataContextType | undefined>(undefined);
// Mock initial data
const INITIAL_OFFERINGS: Offering[] = [{
  id: '1',
  userId: 'member@church.com',
  userName: 'John Smith',
  type: 'Tithes & Offerings',
  amount: 500,
  date: '2024-01-15',
  method: 'Cash',
  currency: 'USD'
}, {
  id: '2',
  userId: 'member@church.com',
  userName: 'John Smith',
  type: 'Building Fund',
  amount: 200,
  date: '2024-01-15',
  method: 'Check',
  currency: 'USD'
}];
const INITIAL_DONATIONS: Donation[] = [{
  id: '1',
  userId: 'member@church.com',
  userName: 'John Smith',
  projectId: '1',
  projectName: 'Johnson Family - Thailand',
  amount: 100,
  currency: 'USD',
  date: '2024-01-10',
  isAnonymous: false
}];
const INITIAL_MEMBERS: Member[] = [{
  id: '1',
  name: 'John Smith',
  email: 'member@church.com',
  phone: '(555) 123-4567',
  status: 'Active',
  joinDate: '2023-01-15',
  avatar: 'JS',
  role: 'member',
  isSuspended: false
}, {
  id: '2',
  name: 'Sarah Johnson',
  email: 'sarah.j@email.com',
  phone: '(555) 234-5678',
  status: 'Active',
  joinDate: '2023-03-20',
  avatar: 'SJ',
  role: 'member',
  isSuspended: false
}, {
  id: '3',
  name: 'Michael Brown',
  email: 'mbrown@email.com',
  phone: '(555) 345-6789',
  status: 'Active',
  joinDate: '2023-05-10',
  avatar: 'MB',
  role: 'member',
  isSuspended: false
}, {
  id: '4',
  name: 'Emily Davis',
  email: 'secretary@church.com',
  phone: '(555) 456-7890',
  status: 'Active',
  joinDate: '2022-11-05',
  avatar: 'ED',
  role: 'secretary',
  isSuspended: false
}, {
  id: '5',
  name: 'Pastor Michael',
  email: 'pastor@church.com',
  phone: '(555) 567-8901',
  status: 'Active',
  joinDate: '2022-01-01',
  avatar: 'PM',
  role: 'pastor',
  isSuspended: false
}, {
  id: '6',
  name: 'David Wilson',
  email: 'david.w@email.com',
  phone: '(555) 678-9012',
  status: 'Active',
  joinDate: '2023-06-15',
  avatar: 'DW',
  role: 'member',
  isSuspended: false
}];
const INITIAL_INVENTORY: InventoryItem[] = [{
  id: '1',
  name: 'Communion Cups',
  quantity: 450,
  minQuantity: 200,
  category: 'Supplies',
  color: 'from-blue-500 to-cyan-500',
  history: []
}, {
  id: '2',
  name: 'Bibles (NIV)',
  quantity: 35,
  minQuantity: 50,
  category: 'Books',
  color: 'from-amber-500 to-orange-500',
  history: []
}, {
  id: '3',
  name: 'Offering Envelopes',
  quantity: 1200,
  minQuantity: 500,
  category: 'Supplies',
  color: 'from-emerald-500 to-teal-500',
  history: []
}];
const INITIAL_ATTENDANCE_EVENTS: AttendanceEvent[] = [{
  id: '1',
  eventName: 'Sunday Morning Service',
  eventType: 'Service',
  date: '2024-01-21',
  time: '10:00 AM',
  expected: 300,
  actual: 287,
  attendees: [],
  trackingMethod: 'manual',
  status: 'completed',
  createdBy: 'admin@church.com',
  recordedBy: 'secretary@church.com'
}, {
  id: '2',
  eventName: 'Wednesday Bible Study',
  eventType: 'Bible Study',
  date: '2024-01-24',
  time: '7:00 PM',
  expected: 80,
  actual: null,
  attendees: [],
  trackingMethod: 'manual',
  status: 'scheduled',
  createdBy: 'secretary@church.com'
}];
const INITIAL_ANNOUNCEMENTS: Announcement[] = [{
  id: '1',
  title: 'Sunday Service - Special Guest Speaker',
  description: 'Join us for a special message from Pastor Michael Johnson',
  date: 'This Sunday, 10:00 AM',
  location: 'Main Sanctuary',
  priority: 'high',
  color: 'from-blue-500 to-cyan-500',
  createdBy: 'admin@church.com',
  audience: 'public'
}, {
  id: '2',
  title: 'Youth Group Meeting',
  description: 'Game night and worship for ages 13-18',
  date: 'Friday, 7:00 PM',
  location: 'Youth Center',
  priority: 'normal',
  color: 'from-indigo-500 to-purple-500',
  createdBy: 'admin@church.com',
  audience: 'youths'
}];
const INITIAL_PROJECTS: Project[] = [{
  id: '1',
  name: 'Johnson Family - Thailand',
  location: 'Bangkok, Thailand',
  focus: 'Church Planting & Education',
  image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&h=300&fit=crop',
  supporters: 45,
  raised: 12500,
  goal: 20000,
  gradient: 'from-blue-600 to-cyan-600'
}, {
  id: '2',
  name: 'Martinez Family - Peru',
  location: 'Lima, Peru',
  focus: 'Medical Missions',
  image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=400&h=300&fit=crop',
  supporters: 38,
  raised: 8300,
  goal: 15000,
  gradient: 'from-indigo-600 to-purple-600'
}, {
  id: '3',
  name: 'Local Food Bank Partnership',
  location: 'Our Community',
  focus: 'Hunger Relief',
  image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=400&h=300&fit=crop',
  supporters: 62,
  raised: 15200,
  goal: 18000,
  gradient: 'from-emerald-600 to-teal-600'
}];
const INITIAL_VISITORS: Visitor[] = [];
const INITIAL_EVENT_VISITORS: EventVisitor[] = [{
  id: '1',
  name: 'James Banda',
  email: 'james.banda@email.com',
  phone: '+260 765 123456',
  eventId: '1',
  eventName: 'Sunday Service - Special Guest Speaker',
  captureTime: '10:15 AM',
  captureDate: '2024-01-21',
  capturedBy: 'secretary@church.com',
  notes: 'Visitor from Lusaka'
}, {
  id: '2',
  name: 'Grace Mulenga',
  email: 'grace.m@email.com',
  phone: '+260 976 234567',
  eventId: '1',
  eventName: 'Sunday Service - Special Guest Speaker',
  captureTime: '10:20 AM',
  captureDate: '2024-01-21',
  capturedBy: 'secretary@church.com',
  notes: 'First time attending'
}];
const INITIAL_MISSION_ACTIVITIES: MissionActivity[] = [];
const INITIAL_MEMBER_ACTIVITIES: MemberActivity[] = [];
export function DataProvider({
  children
}: {
  children: ReactNode;
}) {
  const { user } = useAuth();
  const [offerings, setOfferings] = useState<Offering[]>(INITIAL_OFFERINGS);
  const [donations, setDonations] = useState<Donation[]>(INITIAL_DONATIONS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [attendanceEvents, setAttendanceEvents] = useState<AttendanceEvent[]>(INITIAL_ATTENDANCE_EVENTS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [visitors, setVisitors] = useState<Visitor[]>(INITIAL_VISITORS);
  const [eventVisitors, setEventVisitors] = useState<EventVisitor[]>(INITIAL_EVENT_VISITORS);
  const [missionActivities, setMissionActivities] = useState<MissionActivity[]>(INITIAL_MISSION_ACTIVITIES);
  const [memberActivities, setMemberActivities] = useState<MemberActivity[]>(INITIAL_MEMBER_ACTIVITIES);

  // Per-user currency state
  const [currency, setCurrencyState] = useState<'USD' | 'ZMW'>('USD');

  // Load user-specific currency preference
  useEffect(() => {
    const userId = user?.email || 'guest';
    const savedCurrency = localStorage.getItem(`currency_${userId}`);
    if (savedCurrency === 'USD' || savedCurrency === 'ZMW') {
      setCurrencyState(savedCurrency);
    } else {
      setCurrencyState('USD');
    }
  }, [user]);

  const setCurrency = (newCurrency: 'USD' | 'ZMW') => {
    const userId = user?.email || 'guest';
    localStorage.setItem(`currency_${userId}`, newCurrency);
    setCurrencyState(newCurrency);
  };

  const currencySymbol = currency === 'USD' ? '$' : 'K';

  const formatAmount = (amount: number) => {
    return `${currencySymbol}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };
  const addOffering = (offering: Omit<Offering, 'id'>) => {
    const newOffering = {
      ...offering,
      id: Date.now().toString()
    };
    setOfferings(prev => [newOffering, ...prev]);
  };
  const addBulkOfferings = (offerings: Omit<Offering, 'id'>[]) => {
    const newOfferings = offerings.map((offering, index) => ({
      ...offering,
      id: (Date.now() + index).toString()
    }));
    setOfferings(prev => [...newOfferings, ...prev]);
  };
  const addDonation = (donation: Omit<Donation, 'id'>) => {
    const newDonation = {
      ...donation,
      id: Date.now().toString()
    };
    setDonations(prev => [newDonation, ...prev]);
    // Also update project raised/supporters if needed
    setProjects(prev => prev.map(p => {
      if (p.id === donation.projectId) {
        return {
          ...p,
          raised: p.raised + donation.amount,
          supporters: p.supporters + 1
        };
      }
      return p;
    }));
  };
  const addProject = (project: Omit<Project, 'id' | 'raised' | 'supporters'>) => {
    const newProject = {
      ...project,
      id: Date.now().toString(),
      raised: 0,
      supporters: 0
    };
    setProjects(prev => [newProject, ...prev]);
  };
  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? {
      ...p,
      ...updates
    } : p));
  };
  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };
  const addMember = (member: Omit<Member, 'id'>) => {
    const newMember = {
      ...member,
      id: Date.now().toString(),
      role: member.role || 'member',
      isSuspended: false
    };
    setMembers(prev => [newMember, ...prev]);
  };
  const updateMember = (id: string, updates: Partial<Member>) => {
    setMembers(prev => prev.map(m => m.id === id ? {
      ...m,
      ...updates
    } : m));
  };
  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };
  const changeUserRole = (memberId: string, newRole: Member['role'], _changedBy: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          role: newRole
        };
      }
      return m;
    }));
  };
  const suspendUser = (memberId: string, reason: string, suspendedBy: string, duration?: {
    type: 'permanent' | 'temporary';
    days?: number;
  }) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        const suspendedDate = new Date().toISOString().split('T')[0];
        let suspensionEndDate: string | undefined = undefined;
        if (duration?.type === 'temporary' && duration.days) {
          const endDate = new Date();
          endDate.setDate(endDate.getDate() + duration.days);
          suspensionEndDate = endDate.toISOString().split('T')[0];
        }
        return {
          ...m,
          isSuspended: true,
          suspensionReason: reason,
          suspendedBy,
          suspendedDate,
          suspensionEndDate,
          suspensionType: duration?.type || 'permanent',
          status: 'Inactive' as const
        };
      }
      return m;
    }));
  };
  const unsuspendUser = (memberId: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          isSuspended: false,
          suspensionReason: undefined,
          suspendedBy: undefined,
          suspendedDate: undefined,
          suspensionEndDate: undefined,
          suspensionType: undefined,
          status: 'Active' as const
        };
      }
      return m;
    }));
  };
  const addInventoryItem = (item: Omit<InventoryItem, 'id' | 'history'>) => {
    const newItem = {
      ...item,
      id: Date.now().toString(),
      history: []
    };
    setInventory(prev => [newItem, ...prev]);
  };
  const updateInventoryQuantity = (id: string, change: number, reason: string) => {
    setInventory(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + change,
          history: [...item.history, {
            date: new Date().toISOString(),
            change,
            reason
          }]
        };
      }
      return item;
    }));
  };
  const addAttendanceEvent = (event: Omit<AttendanceEvent, 'id'>) => {
    const newEvent = {
      ...event,
      id: Date.now().toString()
    };
    setAttendanceEvents(prev => [newEvent, ...prev]);
  };
  const recordAttendance = (eventId: string, actual: number, attendees: string[], recordedBy: string) => {
    setAttendanceEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          actual,
          attendees,
          status: 'completed' as const,
          recordedBy
        };
      }
      return event;
    }));
  };
  const addAnnouncement = (announcement: Omit<Announcement, 'id'>) => {
    const newAnnouncement = {
      ...announcement,
      id: Date.now().toString()
    };
    setAnnouncements(prev => [newAnnouncement, ...prev]);
  };
  const updateAnnouncement = (id: string, updates: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? {
      ...a,
      ...updates
    } : a));
  };
  const deleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  };
  const addVisitor = (visitor: Omit<Visitor, 'id'>) => {
    const newVisitor = {
      ...visitor,
      id: Date.now().toString()
    };
    setVisitors(prev => [newVisitor, ...prev]);
  };
  const addEventVisitor = (visitor: Omit<EventVisitor, 'id'>) => {
    const newEventVisitor = {
      ...visitor,
      id: Date.now().toString()
    };
    setEventVisitors(prev => [newEventVisitor, ...prev]);
  };
  const updateEventVisitor = (id: string, updates: Partial<EventVisitor>) => {
    setEventVisitors(prev => prev.map(v => v.id === id ? {
      ...v,
      ...updates
    } : v));
  };
  const deleteEventVisitor = (id: string) => {
    setEventVisitors(prev => prev.filter(v => v.id !== id));
  };
  const addMissionActivity = (activity: Omit<MissionActivity, 'id' | 'currentAmount' | 'contributions'>) => {
    const newActivity = {
      ...activity,
      id: Date.now().toString(),
      currentAmount: 0,
      contributions: []
    };
    setMissionActivities(prev => [newActivity, ...prev]);
  };
  const contributeToMission = (activityId: string, userId: string, userName: string, amount: number) => {
    setMissionActivities(prev => prev.map(activity => {
      if (activity.id === activityId) {
        return {
          ...activity,
          currentAmount: activity.currentAmount + amount,
          contributions: [...activity.contributions, {
            userId,
            userName,
            amount,
            date: new Date().toISOString().split('T')[0]
          }]
        };
      }
      return activity;
    }));
  };
  const addMemberActivity = (activity: Omit<MemberActivity, 'id'>) => {
    const newActivity = {
      ...activity,
      id: Date.now().toString()
    };
    setMemberActivities(prev => [newActivity, ...prev]);
  };
  return <DataContext.Provider value={{
    offerings,
    addOffering,
    addBulkOfferings,
    donations,
    addDonation,
    projects,
    addProject,
    updateProject,
    deleteProject,
    members,
    addMember,
    updateMember,
    deleteMember,
    changeUserRole,
    suspendUser,
    unsuspendUser,
    inventory,
    addInventoryItem,
    updateInventoryQuantity,
    attendanceEvents,
    addAttendanceEvent,
    recordAttendance,
    announcements,
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    visitors,
    addVisitor,
    eventVisitors,
    addEventVisitor,
    updateEventVisitor,
    deleteEventVisitor,
    missionActivities,
    addMissionActivity,
    contributeToMission,
    memberActivities,
    addMemberActivity,
    currency,
    setCurrency,
    currencySymbol,
    formatAmount
  }}>
    {children}
  </DataContext.Provider>;
}
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}