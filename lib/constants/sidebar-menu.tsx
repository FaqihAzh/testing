import {
  AlertTriangle,
  Briefcase,
  Building2,
  ClipboardCheck,
  LayoutDashboard,
  ListChecks,
  Settings,
  Shield,
  Users,
} from 'lucide-react'

import { MenuItemProps } from '@/components/organisms'

export const getSidebarMenuItems = (
  currentPage: string,
  navigate: (page: string) => void,
): MenuItemProps[] => [
  {
    icon: <LayoutDashboard size={20} />,
    label: 'Dashboard',
    expanded: false,
    children: [
      {
        icon: <></>,
        label: 'Risk Assessment & Prakualifikasi',
        onClick: () => navigate('dashboard-rap'),
        active: currentPage === 'dashboard-rap',
      },
      {
        icon: <></>,
        label: 'Implementasi',
        onClick: () => navigate('dashboard-implementasi'),
        active: currentPage === 'dashboard-implementasi',
      },
      {
        icon: <></>,
        label: 'PJA & WIP',
        onClick: () => navigate('dashboard-wip'),
        active: currentPage === 'dashboard-wip',
      },
      {
        icon: <></>,
        label: 'Final Evaluation',
        onClick: () => navigate('dashboard-final-evaluation'),
        active: currentPage === 'dashboard-final-evaluation',
      },
    ],
  },
  {
    icon: <Users size={20} />,
    label: 'Manajemen User',
    onClick: () => navigate('user-management'),
    active: currentPage === 'user-management',
  },
  {
    icon: <Building2 size={20} />,
    label: 'Daftar Kontraktor',
    onClick: () => navigate('contractor-list'),
    active: currentPage === 'contractor-list',
  },
  {
    icon: <Settings size={20} />,
    label: 'Master CSMS',
    expanded: false,
    children: [
      {
        icon: <></>,
        label: 'SPLN',
        onClick: () => navigate('master-spln'),
        active: currentPage === 'master-spln',
      },
      {
        icon: <></>,
        label: 'Unit',
        onClick: () => navigate('master-unit'),
        active: currentPage === 'master-unit',
      },
      {
        icon: <></>,
        label: 'Soal',
        onClick: () => navigate('master-soal'),
        active: currentPage === 'master-soal',
      },
      {
        icon: <></>,
        label: 'KPI',
        onClick: () => navigate('master-kpi'),
        active: currentPage === 'master-kpi',
      },
      {
        icon: <></>,
        label: 'Template Email',
        onClick: () => navigate('master-template-email'),
        active: currentPage === 'master-template-email',
      },
      {
        icon: <></>,
        label: 'FAQ',
        onClick: () => navigate('master-faq'),
        active: currentPage === 'master-faq',
      },
      {
        icon: <></>,
        label: 'Kategori Risiko',
        onClick: () => navigate('master-risk-category'),
        active: currentPage === 'master-risk-category',
      },
      {
        icon: <></>,
        label: 'Pekerjaan',
        onClick: () => navigate('master-jobs'),
        active: currentPage === 'master-jobs',
      },
      {
        icon: <></>,
        label: 'Privacy Policy',
        onClick: () => navigate('master-privacy-policy'),
        active: currentPage === 'master-privacy-policy',
      },
    ],
  },
  {
    icon: <AlertTriangle size={20} />,
    label: 'Risk Assessment',
    onClick: () => navigate('risk-assessment'),
    active: currentPage === 'risk-assessment',
  },
  {
    icon: <ClipboardCheck size={20} />,
    label: 'Prakualifikasi',
    expanded: ['penilaian', 'daftar-final-approve', 'sertifikat'].includes(currentPage),
    children: [
      {
        icon: <></>,
        label: 'Penilaian',
        onClick: () => navigate('evaluation'),
        active: currentPage === 'evaluation',
      },
      {
        icon: <></>,
        label: 'Daftar Final Approve',
        onClick: () => navigate('approval-list'),
        active: currentPage === 'approval-list',
      },
      {
        icon: <></>,
        label: 'Sertifikat',
        onClick: () => navigate('certificate'),
        active: currentPage === 'certificate',
      },
    ],
  },
  {
    icon: <Shield size={20} />,
    label: 'Selection',
    onClick: () => navigate('selection'),
    active: currentPage === 'selection',
  },
  {
    icon: <Briefcase size={20} />,
    label: 'WIP',
    onClick: () => navigate('wip'),
    active: currentPage === 'wip',
  },
  {
    icon: <ListChecks size={20} />,
    label: 'Final Evaluation',
    expanded: false,
    children: [
      {
        icon: <></>,
        label: 'Realisasi KPI dan Final Evaluasi',
        onClick: () => navigate('final-evaluation'),
        active: currentPage === 'final-evaluation',
      },
      {
        icon: <></>,
        label: 'Pekerjaan Selesai',
        onClick: () => navigate('finished-job'),
        active: currentPage === 'finished-job',
      },
    ],
  },
]
