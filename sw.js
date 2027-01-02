self.addEventListener("push",e=>e.waitUntil(self.registration.showNotification("SecretBox",{body:"Ada pesan baru"})));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
