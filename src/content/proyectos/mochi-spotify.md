---
titulo: "Mochi · Spotify"
descripcion: "Página que devuelve el inicio de sesión de Spotify a una mascota electrónica dentro de la red local."
tecnologias: ["HTML", "JavaScript"]
categoria: "Web"
github: https://github.com/obviousfancy/mochi-spotify
rol: "autor"
orden: 13
---

![Página puente de Mochi](/img/proyectos/mochi-spotify/pagina.png)

*La página cuando se abre sin venir desde la mascota.*

## El problema

Mochi es una mascota electrónica que vive en la red de casa. Para conectarla con Spotify hay que iniciar sesión, pero Spotify **solo redirige a páginas HTTPS**, y el dispositivo está en una IP local sin certificado.

## Qué desarrollé

Una página puente de un solo archivo que recibe la respuesta de Spotify y la reenvía al dispositivo.

```text
Mascota ──► login de Spotify ──► esta página (HTTPS) ──► http://IP-local/spotify
```

## Detalle de seguridad

La página solo reenvía si la dirección destino es **de una red privada**; así no puede usarse para redirigir a un sitio de internet. No guarda ni envía nada a otro lado.

```js
const deCasa = /^(192\.168|10\.\d{1,3}|172\.(1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}$/.test(ip);
if (deCasa) {
  location.replace('http://' + ip + '/spotify' + location.search);
}
```
