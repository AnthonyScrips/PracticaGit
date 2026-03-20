document.getElementById("submitBtn").addEventListener("click", function() {
    let valoare = document.getElementById("dataInput").value;
    if(valoare === "") return; // nu facem nimic dacă nu e introdusă data

    // Data introdusă de utilizator
    let data = new Date(valoare);

    // Data și ora exactă când apăsăm submit
    let acum = new Date();

    // Luni și zile în limba română
    let luni = [
        "Ianuarie","Februarie","Martie","Aprilie","Mai","Iunie",
        "Iulie","August","Septembrie","Octombrie","Noiembrie","Decembrie"
    ];

    let zile = [
        "Duminica","Luni","Marti","Miercuri","Joi","Vineri","Sambata"
    ];

    // Extragem anul, luna și ziua săptămânii din data introdusă
    let an = data.getFullYear();
    let luna = luni[data.getMonth()];
    let ziSapt = zile[data.getDay()];

    // Ora, minutele, secunde și milisecunde din momentul click-ului
    let ora = acum.getHours();
    let minute = acum.getMinutes();
    let secunde = acum.getSeconds();
    let milisec = acum.getMilliseconds();

    // Generăm cardul HTML
    let card = `
        <div class="card">
            <p>An: ${an}</p>
            <p>Luna: ${luna}</p>
            <p>Ziua saptamanii: ${ziSapt}</p>
            <p>Ora: ${ora}</p>
            <p>Minute: ${minute}</p>
            <p>Secunde: ${secunde}</p>
            <p>Milisecunde: ${milisec}</p>
        </div>
    `;

    // Adăugăm cardul în container
    document.getElementById("container").innerHTML += card;
});