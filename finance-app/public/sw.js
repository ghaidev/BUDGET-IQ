self.addEventListener("install", () => {
    self.skipWaiting()
})
self.addEventListener("activate", () => {
    self.clients.claim()
})
self.addEventListener("push", event => {
    const data = event.data?.json()
    self.ServiceWorkerRegistration.showNotification(data.title, {
        body: data.body,
        icon: "/icon-192.png"
    })
})