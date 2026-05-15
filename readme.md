/* Slideshow */

.slideshow {
  position: relative;

  width: 100%;
  max-width: 900px;

  margin: auto;
  margin-bottom: 60px;

  display: flex;
  align-items: center;
  justify-content: center;
}

.slideshow img {
  width: 100%;
  height: 450px;

  object-fit: cover;

  border-radius: 24px;

  box-shadow: 0 10px 30px rgba(0,0,0,0.15);

  transition: 0.5s;
}

.slideshow button {
  position: absolute;

  z-index: 10;

  width: 50px;
  height: 50px;

  border-radius: 50%;

  background: rgba(0,0,0,0.7);
}

#prev {
  left: -20px;
}

#next {
  right: -20px;
}