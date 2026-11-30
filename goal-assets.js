// Only two lightweight goal images; preload from the course list without blocking navigation.
const goalDecodedImages=['assets/goal/scene-lite.webp','assets/goal/wolf-lite.webp'].map(src=>{const img=new Image();img.src=src;if(img.decode)img.decode().catch(()=>{});return img});
