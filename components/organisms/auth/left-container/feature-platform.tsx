import { Card } from '@/components/atoms'
import { features } from '@/lib'

import { FeatureCard } from './feature-card'

export const FeaturePlatform = () => {
  return (
    <div className="space-y-8 max-w-125">
      <div className="space-y-2">
        <h1 className="font-semibold text-2xl text-text-white">Welcome to CSMS Platform</h1>
        <p className="text-text-white text-sm">
          Sistem manajemen keselamatan kontraktor yang aman, terpercaya, dan terintegrasi untuk
          ekosistem PLN
        </p>
      </div>
      <Card className="border-white/20 bg-white/10 p-6 grid grid-cols-2">
        {features.map((features, index) => (
          <FeatureCard
            key={index}
            icon={features.icon}
            color={features.color}
            title={features.title}
            description={features.description}
          />
        ))}
      </Card>
    </div>
  )
}
