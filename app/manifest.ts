import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Relay Messaging App',
    short_name: 'Relay',
    start_url: '/',
    display: 'standalone',
    background_color: '#2a7beb',
    theme_color: '#2a7beb',
    icons: [
      {
        src: '/logo.png',
        sizes: '192x192',
        type: 'image/png'
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png'
      }
    ]
  }
}