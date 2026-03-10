// fitur tambah data
function tambahData() {
    var nama = document.getElementById("nama").value.trim();
    var nim = document.getElementById("nim").value.trim();
    var jurusan = document.getElementById("jurusan").value.trim();
    var ipk = document.getElementById("ipk").value.trim();

    showToast("Data mahasiswa berhasil ditambahkan yeeeyy 🎉");

    if (nama === "" || nim === "" || jurusan === "" || ipk === "") {
        showToast("Upsieee isi dulu semua datanya ya!");
        return;
    }

    var table = document.getElementById("tabelMahasiswa").getElementsByTagName("tbody")[0];
    var row = table.insertRow();
    row.classList.add("highlight");

    var cell1 = row.insertCell(0);
    var cell2 = row.insertCell(1);
    var cell3 = row.insertCell(2);
    var cell4 = row.insertCell(3);
    var cell5 = row.insertCell(4);

    cell1.innerHTML = nama;
    cell2.innerHTML = nim;
    cell3.innerHTML = jurusan;
    cell4.innerHTML = ipk;
    cell5.innerHTML = '<button onclick="hapusData(this)">Hapus</button>';

    document.getElementById("nama").value = "";
    document.getElementById("nim").value = "";
    document.getElementById("jurusan").value = "";
    document.getElementById("ipk").value = "";
}

// fitur hapus data
function hapusData(button) {
    var row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);
    showToast("Data mahasiswa berhasil dihapus");
}

// fitur pencarian
document.getElementById("searchInput").addEventListener("keyup", function () {
    var input = this.value.toLowerCase();
    var table = document.getElementById("tabelMahasiswa");
    var tr = table.getElementsByTagName("tr");

    for (var i = 1; i < tr.length; i++) {

        var nama = tr[i].getElementsByTagName("td")[0];
        var nim = tr[i].getElementsByTagName("td")[1];

        if (nama) {

            var textNama = nama.textContent.toLowerCase();
            var textNim = nim.textContent.toLowerCase();

            if (textNama.indexOf(input) > -1 || textNim.indexOf(input) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }

        }
    }
});

// fitur sorting tabel
function sortTable(n) {

    var table = document.getElementById("tabelMahasiswa");
    var rows = table.rows;
    var switching = true;

    while (switching) {
        switching = false;
        for (var i = 1; i < rows.length - 1; i++) {

            var x = rows[i].getElementsByTagName("td")[n];
            var y = rows[i + 1].getElementsByTagName("td")[n];

            if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {

                rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);

                switching = true;

            }

        }

    }

}

function showToast(message) {
    var toast = document.getElementById("toast");
    var toastMessage = document.getElementById("toastMessage");
    toastMessage.innerText = message;
    toast.classList.add("show");
    setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}