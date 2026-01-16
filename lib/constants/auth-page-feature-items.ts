import { ChartColumn, CheckCircle, FileCheck, TriangleAlert } from 'lucide-react'

import { FeatureCardProps } from '@/components/organisms/auth/left-container'

export const features: FeatureCardProps[] = [
  {
    icon: CheckCircle,
    color: 'green',
    title: 'Safety Compliance',
    description: "Monitor contractor's safety compliance in real-time",
  },
  {
    icon: ChartColumn,
    color: 'blue',
    title: 'Analytics Dashboard',
    description: 'Comprehensive safety metrics and insights',
  },
  {
    icon: FileCheck,
    color: 'orange',
    title: 'Document Management',
    description: 'Secure digital document repository',
  },
  {
    icon: TriangleAlert,
    color: 'red',
    title: 'Risk Management',
    description: 'Proactive hazard identification system',
  },
]
