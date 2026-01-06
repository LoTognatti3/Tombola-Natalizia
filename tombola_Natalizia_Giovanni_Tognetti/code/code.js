let a = [];
let b = [];
let c = 0;
ambo = false;
terna = false;
quaterna = false;
cinquina = false;
tombola = false;
let e = false;
let premiRiga = [];
function resetPremi() {
    ambo = false;
    terna = false;
    quaterna = false;
    cinquina = false;
    tombola = false;
    premiRiga = [];
}
function avviaGioco() {
    const f = document.getElementById("cartelle");
    const g = document.getElementById("output");
    f.innerHTML = "";
    g.innerHTML = "";
    document.getElementById("risultato").innerHTML = "";
    a = [];
    b = [];
    c = 0;
    e = false;
    resetPremi();
    const h = generaNumeriCasuali();
    const i = costruisciCartelle(f, h);
    creaInput(g, i);
}
function generaNumeriCasuali() {
    const j = [];
    while (j.length < 90) {
        let k = Math.floor(Math.random() * 90) + 1;
        if (j.includes(k) == false){
        j.push(k);
        }
    }
    return j;
}
function costruisciCartelle(cont, num) {
    let i = 0;
    const cartelle = [];
    for (let c = 0; c < 6; c++) {
        const table = document.createElement("table");
        table.className = "cartella";
        cont.appendChild(table);
        cartelle[c] = [];
        for (let r = 0; r < 3; r++) {
            const tr = document.createElement("tr");
            table.appendChild(tr);
            cartelle[c][r] = [];
            for (let col = 0; col < 5; col++) {
                const td = document.createElement("td");
                td.className = "celle";
                td.id = `casella-${c}-${r}-${col}`;
                td.textContent = num[i++];
                tr.appendChild(td);
                cartelle[c][r][col] = td;
            }
        }
    }
    return cartelle;
}
function creaInput(w, x) {
    const btn = document.createElement("button");
    btn.textContent = "Estrai numero";
    btn.onclick = () => controllaNumero(x);
    w.appendChild(btn);
}
function controllaNumero(aa) {
    let ab;
    do {
        ab = Math.floor(Math.random() * 90) + 1;
    } while (b.includes(ab));
    b.push(ab);
    document.getElementById("risultato").innerHTML = "Numero estratto: " + ab;
    verificaCartelle(aa, ab);
}
function verificaCartelle(ac, ad) {
    for (let ae = 0; ae < 6; ae++) {
        let af = 0;
        for (let ag = 0; ag < 3; ag++) {
            let ah = 0;
            let ai = [];
            for (let aj = 0; aj < 5; aj++) {
                const ak = ac[ae][ag][aj];
                const al = parseInt(ak.textContent);
                if (al == ad) {
                    ak.style.backgroundColor = "red";
                    ak.style.color = "white";
                }
                if (b.includes(al)) {
                    ah++;
                    af++;
                    ai.push(ak);
                }
            }
            const am = `${ae}-${ag}`;
            const an = premiRiga.includes(am);
            assegnaPremi(ah, ai, am, an);
        }
        if (af == 15 && tombola == false) {
            assegnaTombola(ac[ae]);
        }
    }
}
function assegnaPremi(ao, ap, aq, ar) {
    const as = document.getElementById("risultato");
    if (ao == 2 && ambo == false && ar == false) {
        ambo = true;
        c += 2;
        as.innerHTML = "Ambo <br> Punti totali: " + c;
        colora(ap, "orange");
        premiRiga.push(aq);
    } else if (ao == 3 && terna == false && ar == false) {
        terna = true;
        c += 3;
        as.innerHTML = "Terna <br> Punti: " + c;
        colora(ap, "yellow");
        premiRiga.push(aq);
    } else if (ao == 4 && quaterna == false && ar == false) {
        quaterna = true;
        c += 4;
        as.innerHTML = "Quaterna <br> Punti: " + c;
        colora(ap, "lightgreen");
        premiRiga.push(aq);
    } else if (ao == 5 && cinquina == false && e == false && ar == false) {
        cinquina = true;
        c += 5;
        as.innerHTML = "Cinquina <br> Punti: " + c;
        colora(ap, "blue");
        premiRiga.push(aq);
    }
}
function assegnaTombola(at) {
    tombola = true;
    c += 6;
    e = true;
    document.getElementById("risultato").innerHTML = "Tombola <br> Punti " + c;
    for (let au = 0; au < 3; au++) {
        for (let av = 0; av < 5; av++) {
            at[au][av].style.backgroundColor = "purple";
        }
    }
}
function colora(ce, col) {
    for (let i = 0; i < ce.length; i++) {
        ce[i].style.backgroundColor = col;
    }
}
