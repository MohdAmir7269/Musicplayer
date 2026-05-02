let audio = document.getElementById("audioPlay");
let img = document.querySelector('.box img');
let backward = document.getElementById('backward');
let ply = document.getElementById('play');
let pause = document.getElementById('pause');
let forward = document.getElementById('forward');
let songTitle = document.getElementById('songTitle');

let ar = [
    {
        "title": "Ishq Hai",
        "path": "/music/song1.mp3",
        "image": "/image/ishq.jpg" 
    },
    {
        "title": "Soulmate",
        "path": "/music/song2.mp3",
        "image": "/image/soulmate.jpg"
    },
    {
        "title": "Pahli Bhi",
        "path": "/music/song3.mp3",  
        "image": "/image/pehli bhi.jpg"  
        },
];

let i = 0;  
ply.onclick = () => {
    audio.play();
    ply.style.display = "none";
    pause.style.display = "inline-block";
};


pause.onclick = () => {
    audio.pause();
    pause.style.display = "none";
    ply.style.display = "inline-block";
};


forward.onclick = () => {
    i = (i + 1) % ar.length;
    audio.src = ar[i].path;
    img.src = ar[i].image;
    audio.play();
    ply.style.display = "none";
    pause.style.display = "inline-block";
    document.querySelector("p").innerHTML = ar[i].title;
};


backward.onclick = () => {
    i = (i - 1 + ar.length) % ar.length;
    audio.src = ar[i].path;
    img.src = ar[i].image;
    audio.play();
    ply.style.display = "none";
    pause.style.display = "inline-block";
    document.querySelector("p").innerHTML = ar[i].title;
};

audio.src = ar[i].path;

