/** @type {HTMLDivElement} */
const infoDiv = document.getElementById('info')

// get params from url
const data = new URLSearchParams(
    window.location.search
);

// parcourir toutes les données 
for(let [ key, value ] of data.entries()) {
    const p = document.createElement('p')
    p.innerText = `${key}: ${value}`
    infoDiv.append(p)
}