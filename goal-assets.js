// Keep decoded, shared goal artwork ready without blocking the course list or navigation.
const goalArtwork = ["assets/goal/hound.webp", "assets/goal/lynx.webp", "assets/goal/floor.webp", "assets/goal/paperdots.webp", "assets/goal/dog.webp", "assets/goal/desk.webp", "assets/goal/raccoon.webp", "assets/goal/office.webp", "assets/goal/wolf.webp", "assets/goal/poodle.webp", "assets/goal/paperback.svg", "assets/goal/paperfront.svg", "assets/goal/badgeback.svg", "assets/goal/badgefront.svg", "assets/goal/speaker.svg"];
const goalDecodedImages=[];
function warmGoalArtwork(){
 for(const src of goalArtwork){
  const image=new Image();image.decoding='async';image.src=src;goalDecodedImages.push(image);
  if(image.decode)image.decode().catch(()=>{});
 }
}
if('requestIdleCallback' in window)requestIdleCallback(warmGoalArtwork,{timeout:500});
else setTimeout(warmGoalArtwork,0);
