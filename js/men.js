const html = document.documentElement;
const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");

const frameCount = 56;
const currentFrame = index => (
  `./assets/img/animacija/${index.toString().padStart(4, '0')}.jpg`
)

const preloadImages = () => {
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};


const img = new Image()
img.src = currentFrame(1);
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
img.onload=function(){
  context.drawImage(img, 0, 0);
}

const updateImage = index => {
  img.src = currentFrame(index);
  context.drawImage(img, 0, 0);
}

window.addEventListener('scroll', () => {
     
    const scrollTop = html.scrollTop;
    // Subtract stackElement's height from the maximum scrollable height
    const maxScrollTop = html.scrollHeight - window.innerHeight;
    const scrollFraction = scrollTop / maxScrollTop;
  
    // Ensure scrollFraction doesn't exceed 1
    const adjustedScrollFraction = Math.min(scrollFraction, 1);
  
    const frameIndex = Math.min(
      frameCount - 1,
      Math.ceil(adjustedScrollFraction * frameCount)
    );
  
    requestAnimationFrame(() => updateImage(frameIndex + 1));
  });

preloadImages()