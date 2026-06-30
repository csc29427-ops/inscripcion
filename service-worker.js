const CACHE_NAME="inscripciones-v1";


const archivos=[

"./index.html",

"./manifest.json"

];




// INSTALAR PWA

self.addEventListener("install",event=>{


event.waitUntil(

caches.open(CACHE_NAME)

.then(cache=>{


return cache.addAll(archivos);


})


);


});





// ACTIVAR


self.addEventListener("activate",event=>{


console.log("Service Worker activo");


});






// FUNCIONAMIENTO OFFLINE


self.addEventListener("fetch",event=>{


event.respondWith(


caches.match(event.request)

.then(response=>{


return response || fetch(event.request);


})


);



});