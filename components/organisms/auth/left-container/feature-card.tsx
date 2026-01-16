import React from 'react'

import { LucideIcon } from 'lucide-react'

import { Card } from '@/components/atoms'

type Color = 'green' | 'blue' | 'orange' | 'red'

const colorClasses: Record<Color, string> = {
  green: 'bg-badge-green/20 text-badge-green',
  blue: 'bg-badge-blue/20 text-badge-blue',
  orange: 'bg-badge-orange/20 text-badge-orange',
  red: 'bg-badge-red/20 text-badge-red',
}

export type FeatureCardProps = {
  icon: LucideIcon
  color: Color
  title: string
  description: string
}

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <Card className="border-white/15 bg-white/8 rounded-lg p-5 gap-3">
      {React.createElement(props.icon, {
        className: `${colorClasses[props.color]} rounded-sm p-2.5`,
        size: 38,
      })}
      <div>
        <h2 className="font-semibold text-text-white text-sm">{props.title}</h2>
        <p className="text-text-white text-xs font-light">{props.description}</p>
      </div>
    </Card>
  )
}
