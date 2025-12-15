const PI_TABUNG = 3.14;

function hitungVolumeTabung() {
    
    const jarijari = parseFloat(document.getElementById('jarijari').value);
    const tinggi = parseFloat(document.getElementById('tinggi').value);

    if (isNaN(jarijari) || isNaN(tinggi) || jarijari <= 0 || tinggi <= 0) {
        alert("🚨 Harap masukkan nilai numerik yang valid (lebih dari 0) untuk Jari-Jari dan Tinggi.");
        return;
    }

    const volume = PI_TABUNG * jarijari * jarijari * tinggi;

    alert(`🎉 Hasil Perhitungan Volume Tabung:\nJari-Jari: ${jarijari}\nTinggi: ${tinggi}\nKonstanta Pi: ${PI_TABUNG}\n-------------------------\nVolume: ${volume.toFixed(2)}`); // Menggunakan toFixed(2) untuk 2 desimal
}