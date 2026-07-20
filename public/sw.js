self.addEventListener('push', (event) => {
  const data = event.data?.json() || { title: 'LinguaShield', body: 'Análisis completado' }
  const options = {
    body: data.body,
    icon: '/shield.png',
    badge: '/shield.png',
    data: { url: data.url || '/app' }
  }
  event.waitUntil(self.registration.showNotification(data.title, options))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url || '/app'
  event.waitUntil(clients.openWindow(url))
})