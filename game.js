const mapa = document.querySelector(".game-scene")


mapa.addEventListener("click", (pescar) => {
    const rect = mapa.getBoundingClientRect()
    console.log("le picaste al río")
    console.log(rect.left);
    console.log(rect.top);
    const x = pescar.clientX - rect.left;
    const y = pescar.clientY - rect.top;
    console.log(x);
    console.log(y);
    console.log(rect.width);
    console.log(rect.height);
    const mapX = x * 320/rect.width;
    const mapY = y * 180/rect.height;

    console.log(mapX);
    console.log(mapY);

});
