
/******************************************
/* LAYOUT ANIMATION BY https://codepen.io/pavi2410/pen/oNjGVgM
/*******************************************/

const state = {
  fps: 30,
  color: "#0f0",
  charset: "01",
  size: 15
};

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let w, h, p;
const resize = () => {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;

  p = Array(Math.ceil(w / state.size)).fill(0);
};
window.addEventListener("resize", resize);
resize();

const random = (items) => items[Math.floor(Math.random() * items.length)];

const draw = () => {
  ctx.fillStyle = "rgba(0,0,0,.05)";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = state.color;

  ctx.font = state.size + "px monospace";
  for (let i = 0; i < p.length; i++) {
    let v = p[i];
    ctx.fillText(random(state.charset), i * state.size, v);
    p[i] = v >= h || v >= 10000 * Math.random() ? 0 : v + state.size;
  }
};

let interval = setInterval(draw, 1000 / state.fps);



/******************************************
/* API CODE
/*******************************************/


function fetchData() {
    const email = document.querySelector('input').value
    const url = `https://proxy.corsfix.com/?https://leakcheck.net/api/public?check=${email}`
    fetch(url, { headers: { "x-corsfix-headers": JSON.stringify({ Origin: "localhost", Referer: "localhost", })}})
        .then( res => res.json())
        .then( data => {
            if (data.success && data.sources && data.sources.length >= 1) {
                for (i in data.sources) {
                    let d = document.createElement('div')
                    d.setAttribute('class', 'leakContainer');
                    d.innerHTML = `<span>E-Mail: ${email}</span><span>Date of Leak: ${data.sources[i].date}</span> \n <span>Source of Leak: ${data.sources[i].name}</span>`
                    document.querySelector('.results').append(d) 
                }
            }
        })
        .catch(err => console.log(err))
}

document.querySelector('button').addEventListener('click', fetchData)
