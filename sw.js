// Service worker بسيط: بيخلي المتصفح يعتبر الموقع تطبيق قابل للتثبيت. مفيش تخزين مؤقت للبيانات.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
