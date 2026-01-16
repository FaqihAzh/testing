'use client'

import React from 'react'

import { FeaturePlatform } from '../../auth/left-container'

export const AuthClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="lg:grid lg:grid-cols-2 h-full max-h-screen">
      <div className="bg-[url(/images/container-login-left-background-stretched.png)] bg-cover bg-center  hidden lg:flex items-center justify-center p-4 h-full">
        <FeaturePlatform />
      </div>
      <div className="bg-linear-to-b from-bg-quaternary to-bg-active-start h-full overflow-auto">
        {children}
      </div>
    </div>
  )
}
