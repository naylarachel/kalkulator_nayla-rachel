        //  Menunggu hingga seluruh konten DOM dimuat sebelum menjalankan skrip
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Mengambil elemen-elemen penting dari DOM
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  URL gambar untuk berbagai status kalkulator
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Fungsi untuk mengubah gambar status berdasarkan keadaan kalkulator 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    // Mengembalikan gambar status kalkulator ke kondisi normal/default 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Fungsi untuk membersihkan tampilan kalkulator 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Fungsi untuk menghapus karakter terakhir dari tampilan kalkulator 
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Fungsi untuk menambahkan nilai ke tampilan kalkulator 
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsi untuk menghitung hasil dari ekspresi yang dimasukkan 
             */
            function calculateResult() {
                //  Mengecek apakah input display kosong 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Memberikan jeda 1.5 detik sebelum layar dibersihkan lagi
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Menghitung ekspresi matematika yang ada di display 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Mengubah simbol persen (%) menjadi pembagian 100 agar bisa dihitung 
                    ); 
                    
                    //  Mengecek apakah hasil perhitungan valid (bukan Infinity atau NaN) 
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Mengubah gambar status menjadi "berhasil" 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); // Mengubah gambar status menjadi "error" 
                    setTimeout(clearDisplay, 1500); // Membersihkan layar setelah 1.5 detik
                }
            }


            //  Menambahkan event listener ke setiap tombol kalkulator
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Menangani aksi berdasarkan nilai tombol yang ditekan
                    switch(value) {
                        case 'C':

                            // Memanggil function untuk membersihkan tampilan
                            clearDisplay();
                            break;
                        case 'DEL':
                           
                            // Memanggil function untuk menghapus karakter terakhir
                            deleteLastChar();
                            break;
                        case '=':
                            
                            // Memanggil function untuk menghitung hasil
                            calculateResult();
                            break;
                        default:
                            
                            // Menambahkan nilai tombol ke tampilan
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Menambahkan event listener untuk penekanan tombol keyboard
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });