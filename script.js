function recommendPC() {

    const budget = document.getElementById("budget").value;
    const purpose = document.getElementById("purpose").value;
    const cpuBrand = document.getElementById("cpuBrand").value;
    const caseColor = document.getElementById("caseColor").value;

    let result = "";

    if (budget === "500") {

        result = `
        <div class="build-card">

            <h2>⭐ Budget Gaming Build</h2>

            <p><strong>💻 CPU:</strong> ${cpuBrand} Ryzen 5 5500</p>

            <p><strong>🎮 GPU:</strong> RX 6600</p>

            <p><strong>🧠 RAM:</strong> 16GB DDR4</p>

            <p><strong>💾 Storage:</strong> 1TB NVMe SSD</p>

            <p><strong>🖥 Case:</strong> ${caseColor}</p>

            <p><strong>💰 Estimated Price:</strong> $680</p>

            <hr>

            <h3>🎯 Performance</h3>

            <p>Fortnite: 200 FPS</p>

            <p>Valorant: 320 FPS</p>

            <p>Warzone: 110 FPS</p>

        </div>
        `;
    }

    else if (budget === "1000") {

        result = `
        <div class="build-card">

            <h2>⭐⭐⭐ Mid Range Build</h2>

            <p><strong>💻 CPU:</strong> ${cpuBrand} Ryzen 5 7600</p>

            <p><strong>🎮 GPU:</strong> RTX 4060</p>

            <p><strong>🧠 RAM:</strong> 32GB DDR5</p>

            <p><strong>💾 Storage:</strong> 2TB NVMe SSD</p>

            <p><strong>🖥 Case:</strong> ${caseColor}</p>

            <p><strong>💰 Estimated Price:</strong> $1040</p>

            <hr>

            <h3>🎯 Performance</h3>

            <p>Fortnite: 260 FPS</p>

            <p>Valorant: 420 FPS</p>

            <p>Warzone: 170 FPS</p>

        </div>
        `;
    }

    else if (budget === "1500") {

        result = `
        <div class="build-card">

            <h2>⭐⭐⭐⭐ High-End Build</h2>

            <p><strong>💻 CPU:</strong> ${cpuBrand} Ryzen 7 7700X</p>

            <p><strong>🎮 GPU:</strong> RTX 4070 Super</p>

            <p><strong>🧠 RAM:</strong> 32GB DDR5</p>

            <p><strong>💾 Storage:</strong> 2TB NVMe SSD</p>

            <p><strong>🖥 Case:</strong> ${caseColor}</p>

            <p><strong>💰 Estimated Price:</strong> $1480</p>

            <hr>

            <h3>🎯 Performance</h3>

            <p>Fortnite: 320 FPS</p>

            <p>Valorant: 500 FPS</p>

            <p>Warzone: 220 FPS</p>

        </div>
        `;
    }

    else {

        result = `
        <div class="build-card">

            <h2>⭐⭐⭐⭐⭐ Ultimate Build</h2>

            <p><strong>💻 CPU:</strong> ${cpuBrand} Ryzen 9 9900X</p>

            <p><strong>🎮 GPU:</strong> RTX 5080</p>

            <p><strong>🧠 RAM:</strong> 64GB DDR5</p>

            <p><strong>💾 Storage:</strong> 4TB NVMe SSD</p>

            <p><strong>🖥 Case:</strong> ${caseColor}</p>

            <p><strong>💰 Estimated Price:</strong> $2250</p>

            <hr>

            <h3>🎯 Performance</h3>

            <p>Fortnite: 500+ FPS</p>

            <p>Valorant: 700+ FPS</p>

            <p>Warzone: 320 FPS</p>

        </div>
        `;
    }

    document.getElementById("result").innerHTML = result;

}