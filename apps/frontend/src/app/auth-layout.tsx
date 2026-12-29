import { Outlet } from 'react-router'

import { Header } from '@/widgets/header'

export const AuthLayout = () => (
  <div className="flex min-h-dvh flex-col">
    <Header />
    <main className="auth-surface flex grow items-center justify-center bg-muted px-4 py-10 sm:pb-24">
      <section className="w-full max-w-[408px] rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
        <Outlet />
      </section>
    </main>
  </div>
)
