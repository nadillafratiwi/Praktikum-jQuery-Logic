
$(document).ready(function () {

    // =====================================
    // SOAL 1: IF ELSE - CEK KELULUSAN
    // =====================================

    $("#cekNilai").click(function () {

        let input = $("#nilai").val();
        let nilai = Number(input);

        if (input.trim() === "" || isNaN(nilai) || nilai < 0 || nilai > 100) {

            $("#hasilNilai")
                .text("Input tidak valid! Masukkan nilai antara 0-100.")
                .css("color", "red");

        } else if (nilai >= 60) {

            $("#hasilNilai")
                .text("Selamat, Anda LULUS!")
                .css("color", "green");

        } else {

            $("#hasilNilai")
                .text("Maaf, Anda TIDAK LULUS!")
                .css("color", "red");

        }

    });


    // =====================================
    // SOAL 2: EACH - UBAH WARNA KOTAK
    // =====================================

    $("#ubahWarna").click(function () {

        $(".kotak").each(function () {

            $(this).css("background-color", "yellow");

        });

    });


    // =====================================
    // SOAL 3: EACH DAN IF ELSE - CEK STOK
    // =====================================

    $("#cekStok").click(function () {

        $(".barang").each(function () {

            let stok = Number($(this).data("stok"));

            // Menghapus status sebelumnya
            $(this).find(".status").remove();

            if (stok === 0) {

                $(this).css("background-color", "pink");

                $(this).append('<span class="status"> - Habis</span>');

            } else if (stok < 5) {

                $(this).css("background-color", "yellow");

                $(this).append('<span class="status"> - Stok Menipis</span>');

            } else {

                $(this).css("background-color", "lightgreen");

                $(this).append('<span class="status"> - Tersedia</span>');

            }

        });

        // Menampilkan pesan setelah pemeriksaan selesai
        $("#hasilStok").text("Pemeriksaan stok selesai!");

    });

});
