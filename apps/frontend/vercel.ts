const backend = new URL(process.env.BACKEND_URL ?? '')

if (backend.protocol !== 'https:' || backend.username || backend.password) {
  throw new Error('BACKEND_URL must be the public HTTPS origin of the NestJS app')
}

export const config = {
  rewrites: [
    { source: '/api/:path*', destination: `${backend.origin}/api/:path*` },
    { source: '/login', destination: '/index.html' },
    { source: '/register', destination: '/index.html' },
    { source: '/verify-email', destination: '/index.html' },
  ],
}
