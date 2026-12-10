const isLoggedIn = localStorage.getItem("booklyLoggedIn") === "true";
const activeUser = localStorage.getItem("booklyUser");

if (!isLoggedIn || activeUser !== "buku") {
    localStorage.removeItem("booklyLoggedIn");
    localStorage.removeItem("booklyUser");
    window.location.href = "login.html";
}

window.logoutBookly = function() {
    localStorage.removeItem("booklyLoggedIn");
    localStorage.removeItem("booklyUser");
    window.location.href = "login.html";
};

const booksData = {
    "cantik-itu-luka": {
        title: "Cantik Itu Luka",
        author: "Eka Kurniawan",
        rating: "⭐ 4.9 | Fiction (18+)",
        genre: "Fiction",
        age: "🔞 Usia: 18+ Tahun",
        cover: "images/cantik-itu-luka.jpeg",
        synopsis: "Di akhir masa kolonial, seorang perempuan dipaksa menjadi pelacur. Kehidupan keturunannya diwarnai kutukan, tragedi sejarah, dan realisme magis yang memikat di kota pesisir Halimunda."
    },
    "i-want-to-die": {
        title: "I Want To Die But I Want To Eat Tteokpokki",
        author: "Baek Se Hee",
        rating: "⭐ 4.8 | Self Improvement (15+)",
        genre: "Self Improvement",
        age: "Usia: 15+ Tahun",
        cover: "images/i-want-to-die.jpeg",
        synopsis: "Kumpulan percakapan jujur dan menyentuh antara penulis yang mengalami distimia (depresi ringan berkepanjangan) dengan psikiaternya tentang mencintai diri sendiri."
    },
    "laut-bercerita": {
        title: "Laut Bercerita",
        author: "Leila S.",
        rating: "⭐ 4.9 | Fiction (17+)",
        genre: "Fiction",
        age: "Usia: 17+ Tahun",
        cover: "images/laut-bercerita.jpeg",
        synopsis: "Kisah persahatan, cinta, keluarga, dan kehilangan para aktivis mahasiswa pada masa kelam tahun 1998 yang diceritakan dari sudut pandang Biru Laut dan adiknya, Asmara."
    },
    "bumi": {
        title: "Bumi",
        author: "Tere Liye",
        rating: "⭐ 4.8 | Fantasy (12+)",
        genre: "Fantasy",
        age: "Usia: 12+ Tahun",
        cover: "images/bumi.jpg",
        synopsis: "Petualangan Raib, Seli, dan Ali menjelajahi dunia paralel penuh kekuatan menakjubkan dan rahasia besar yang tersembunyi di balik kehidupan remaja biasa."
    },
    "hujan": {
        title: "Hujan",
        author: "Tere Liye",
        rating: "⭐ 4.9 | Fiction (13+)",
        genre: "Fiction",
        age: "Usia: 13+ Tahun",
        cover: "images/hujan.jpg",
        synopsis: "Berlatar tahun 2042-2050, Lail berusaha melupakan kenangan pahit bencana alam dan kisah cintanya bersama Esok melalui teknologi penghapus memori."
    },
    "laskar-pelangi": {
        title: "Laskar Pelangi",
        author: "Andrea Hirata",
        rating: "⭐ 4.9 | Fiction (10+)",
        genre: "Fiction",
        age: "Usia: 10+ Tahun",
        cover: "images/laskar-pelangi.jpg",
        synopsis: "Perjuangan penuh tawa dan air mata sepuluh anak Belitung di sekolah Muhammadiyah yang hampir roboh dalam mengejar mimpi dan pendidikan."
    },
    "atomic-habits": {
        title: "Atomic Habits",
        author: "James Clear",
        rating: "⭐ 4.9 | Self Improvement (15+)",
        genre: "Self Improvement",
        age: "Usia: 15+ Tahun",
        cover: "images/atomic-habits.jpeg",
        synopsis: "Panduan praktis membangun kebiasaan baik dan menghilangkan kebiasaan buruk melalui perubahan-perubahan kecil sebesar 1% setiap hari."
    },
    "dilan-1990": {
        title: "Dilan 1990",
        author: "Pidi Baiq",
        rating: "⭐ 4.7 | Romance (15+)",
        genre: "Romance",
        age: "Usia: 15+ Tahun",
        cover: "images/dilan-1990.jpeg",
        synopsis: "Kisah romansa SMA klasik tahun 1990 di Bandung antara Milea, siswi pindahan dari Jakarta, dengan Dilan, panglima tempur geng motor yang unik dan puitis."
    },
    "pulang": {
        title: "Pulang",
        author: "Tere Liye",
        rating: "⭐ 4.8 | Fiction (15+)",
        genre: "Fiction",
        age: "Usia: 15+ Tahun",
        cover: "images/pulang.jpg",
        synopsis: "Perjalanan Bujang dalam dunia shadow economy yang penuh pertarungan, kesetiaan, dan pencarian makna sejati dari kata pulang."
    },
    "filosofi-teras": {
        title: "Filosofi Teras",
        author: "Henry Manampiring",
        rating: "⭐ 4.9 | Self Improvement (15+)",
        genre: "Self Improvement",
        age: "Usia: 15+ Tahun",
        cover: "images/filosofi teras.jpg",
        synopsis: "Penerapan filsafat Stoikisme kuno untuk mengatasi emosi negatif, kecemasan berlebih, dan membangun ketangguhan mental di era modern."
    },
    "harry-potter": {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        rating: "⭐ 4.9 | Fantasy (10+)",
        genre: "Fantasy",
        age: "Usia: 10+ Tahun",
        cover: "images/harry potter.jpg",
        synopsis: "Di ulang tahunnya yang ke-11, Harry Potter mengetahui bahwa dirinya adalah penyihir dan memulai petualangan pertamanya di Sekolah Sihir Hogwarts."
    },
    "sherlock-holmes": {
        title: "A Study in Scarlet",
        author: "Arthur Conan Doyle",
        rating: "⭐ 4.8 | Mystery (13+)",
        genre: "Mystery",
        age: "Usia: 13+ Tahun",
        cover: "images/A Study in Scarlet.jpg",
        synopsis: "Pertemuan pertama Dr. John Watson dengan detektif eksentrik Sherlock Holmes dalam memecahkan kasus pembunuhan misterius di London."
    },
    "and-then-there-were-none": {
        title: "And Then There Were None",
        author: "Agatha Christie",
        rating: "⭐ 4.9 | Mystery (15+)",
        genre: "Mystery",
        age: "Usia: 15+ Tahun",
        cover: "images/And Then There Were None.jpg",
        synopsis: "Sepuluh orang asing diundang ke sebuah pulau terpencil, namun satu per satu mulai tewas sesuai dengan syair sajak anak-anak misterius."
    },
    "the-midnight-library": {
        title: "The Midnight Library",
        author: "Matt Haig",
        rating: "⭐ 4.7 | Fantasy (15+)",
        genre: "Fantasy",
        age: "Usia: 15+ Tahun",
        cover: "images/The Midnight Library.jpg",
        synopsis: "Di antara hidup dan mati terdapat perpustakaan tak terbatas di mana Nora Seed dapat mencoba berbagai versi kehidupan lain dari setiap penyesalannya."
    }
};

function attachLocalImageFallback(imgEl, basePath) {
    if (!imgEl || !basePath) return;
    const cleanBase = basePath.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const exts = [".jpg", ".jpeg", ".png", ".webp"];
    let attempt = 0;

    imgEl.onerror = function() {
        attempt++;
        if (attempt < exts.length) {
            imgEl.src = cleanBase + exts[attempt];
        } else {
            imgEl.onerror = null;
        }
    };
}

const FINE_PER_DAY = 2000;

window.openDetail = function(bookId) {
    window.location.href = `detail.html?id=${bookId}`;
};

function censorText(text, visibleStart = 2, visibleEnd = 0) {
    if (!text || text === "-") return "-";
    const str = String(text).trim();
    if (str.length <= visibleStart + visibleEnd) {
        return str.charAt(0) + "***";
    }
    const startPart = str.slice(0, visibleStart);
    const endPart = visibleEnd > 0 ? str.slice(-visibleEnd) : "";
    const starsCount = Math.max(3, str.length - visibleStart - visibleEnd);
    return startPart + "*".repeat(starsCount) + endPart;
}

function formatRupiah(amount) {
    return "Rp " + amount.toLocaleString("id-ID");
}

function getTodayDateStr() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function calculateLateInfo(returnDateStr, compareDateStr = getTodayDateStr()) {
    const due = new Date(returnDateStr + "T00:00:00");
    const current = new Date(compareDateStr + "T00:00:00");
    const diffTime = current - due;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
        return {
            isLate: true,
            lateDays: diffDays,
            fine: diffDays * FINE_PER_DAY
        };
    }
    return {
        isLate: false,
        lateDays: 0,
        fine: 0
    };
}

function saveToLoanHistory(loanItem) {
    const returnedDate = getTodayDateStr();
    const lateInfo = calculateLateInfo(loanItem.returnDate, returnedDate);

    let history = JSON.parse(localStorage.getItem("loanHistory")) || [];
    history.unshift({
        ...loanItem,
        actualReturnDate: returnedDate,
        lateDays: lateInfo.lateDays,
        fine: lateInfo.fine
    });
    localStorage.setItem("loanHistory", JSON.stringify(history));
}

window.returnBookFromCard = function(bookId) {
    let borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const index = borrowedBooks.findIndex(item => item.id === bookId);

    if (index !== -1) {
        const returnedItem = borrowedBooks[index];
        saveToLoanHistory(returnedItem);

        borrowedBooks.splice(index, 1);
        localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));

        let bookStocks = JSON.parse(localStorage.getItem("bookStocks")) || {};
        const currentStock = bookStocks[bookId] !== undefined ? bookStocks[bookId] : 5;
        bookStocks[bookId] = Math.min(5, currentStock + 1);
        localStorage.setItem("bookStocks", JSON.stringify(bookStocks));

        location.reload();
    }
};

window.deleteBookReview = function(bookId, reviewIndex) {
    const allReviews = JSON.parse(localStorage.getItem("bookReviews")) || {};
    if (allReviews[bookId]) {
        allReviews[bookId].splice(reviewIndex, 1);
        localStorage.setItem("bookReviews", JSON.stringify(allReviews));
        location.reload();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const MAX_STOCK = 5;

    const fixClickStyle = document.createElement("style");
    fixClickStyle.textContent = `
        .book-card, .book-card *, button, a, input, select, textarea {
            pointer-events: auto !important;
        }
        .book-card, button, a {
            cursor: pointer !important;
        }
        .hero-decoration {
            pointer-events: none !important;
        }
    `;
    document.head.appendChild(fixClickStyle);

    const navMenu = document.querySelector(".nav-menu");
    if (navMenu && !document.getElementById("logoutBtn")) {
        const logoutBtn = document.createElement("button");
        logoutBtn.id = "logoutBtn";
        logoutBtn.type = "button";
        logoutBtn.textContent = "Logout";
        logoutBtn.title = "Keluar dari Akun";
        logoutBtn.style.cssText = "margin-left: 8px; padding: 6px 12px; border-radius: 8px; border: 1px solid #9b5265; background: transparent; color: #9b5265; font-weight: bold; cursor: pointer; position: relative; z-index: 100;";
        logoutBtn.addEventListener("click", window.logoutBookly);
        navMenu.appendChild(logoutBtn);
    }

    const darkModeToggle = document.getElementById("darkModeToggle");
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        if (darkModeToggle) darkModeToggle.textContent = "☀️";
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
            darkModeToggle.textContent = isDark ? "☀️" : "🌙";
        });
    }

    let bookStocks = JSON.parse(localStorage.getItem("bookStocks")) || {};

    function getStock(id) {
        if (bookStocks[id] === undefined) {
            bookStocks[id] = MAX_STOCK;
            localStorage.setItem("bookStocks", JSON.stringify(bookStocks));
        }
        return bookStocks[id];
    }

    function updateStock(id, newStock) {
        bookStocks[id] = Math.max(0, Math.min(MAX_STOCK, newStock));
        localStorage.setItem("bookStocks", JSON.stringify(bookStocks));
    }

    let rawLoans = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const cleanedLoans = rawLoans.filter(book => book.borrowerName && book.borrowerName.trim() !== "" && book.borrowerName !== "-");
    if (cleanedLoans.length !== rawLoans.length) {
        rawLoans.forEach(book => {
            if (!book.borrowerName || book.borrowerName.trim() === "" || book.borrowerName === "-") {
                updateStock(book.id, getStock(book.id) + 1);
            }
        });
        localStorage.setItem("borrowedBooks", JSON.stringify(cleanedLoans));
    }

    document.querySelectorAll(".book-card").forEach(card => {
        card.style.cursor = "pointer";
        card.style.pointerEvents = "auto";
        const onclickAttr = card.getAttribute("onclick");
        if (onclickAttr && onclickAttr.includes("openDetail('")) {
            const match = onclickAttr.match(/openDetail\('([^']+)'\)/);
            if (match && match[1]) {
                const id = match[1];
                const imgEl = card.querySelector("img");
                if (imgEl && booksData[id]) {
                    attachLocalImageFallback(imgEl, booksData[id].cover);
                    imgEl.src = booksData[id].cover;
                }
                card.addEventListener("click", () => window.openDetail(id));
                const stok = getStock(id);
                const stockBadge = document.createElement("p");
                stockBadge.style.fontSize = "0.9em";
                stockBadge.style.fontWeight = "bold";
                stockBadge.style.color = stok > 0 ? "#4a7c59" : "#c0392b";
                stockBadge.textContent = stok > 0 ? `📦 Stok: ${stok} / ${MAX_STOCK}` : `❌ Stok Habis`;
                card.appendChild(stockBadge);
            }
        }
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const keyword = searchInput.value.toLowerCase();
            document.querySelectorAll(".book-card").forEach(card => {
                const text = card.textContent.toLowerCase();
                card.style.display = text.includes(keyword) ? "block" : "none";
            });
        });
    }

    const genreButtons = document.querySelectorAll(".genre-filter button");
    const recommendationContainer = document.getElementById("recommendationContainer");
    const recEmptyText = document.getElementById("recEmptyText");

    genreButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const selectedGenre = btn.getAttribute("data-genre");

            if (recommendationContainer) {
                recommendationContainer.innerHTML = "";
                if (recEmptyText) recEmptyText.style.display = "none";

                Object.keys(booksData).forEach(id => {
                    const book = booksData[id];
                    if (book.genre.toLowerCase() === selectedGenre.toLowerCase()) {
                        const stok = getStock(id);
                        const card = document.createElement("div");
                        card.className = "book-card";
                        card.addEventListener("click", () => window.openDetail(id));
                        card.innerHTML = `
                            <div class="book-cover">
                                <img src="${book.cover}" alt="${book.title}">
                            </div>
                            <h3>${book.title}</h3>
                            <p>${book.author}</p>
                            <p>${book.rating}</p>
                            <p style="font-weight: bold; color: #9b5265;">${book.age}</p>
                            <p style="font-size: 0.9em; font-weight: bold; color: ${stok > 0 ? '#4a7c59' : '#c0392b'};">
                                ${stok > 0 ? `📦 Stok: ${stok} / ${MAX_STOCK}` : `❌ Stok Habis`}
                            </p>
                        `;
                        attachLocalImageFallback(card.querySelector("img"), book.cover);
                        recommendationContainer.appendChild(card);
                    }
                });
            } else {
                document.querySelectorAll(".book-card").forEach(card => {
                    const text = card.textContent.toLowerCase();
                    card.style.display = text.includes(selectedGenre.toLowerCase()) ? "block" : "none";
                });
            }
        });
    });

    const detailTitle = document.getElementById("detailTitle");
    if (detailTitle) {
        const urlParams = new URLSearchParams(window.location.search);
        const bookId = urlParams.get("id") || "cantik-itu-luka";
        const book = booksData[bookId];

        if (book) {
            const detailCoverEl = document.getElementById("detailCover");
            attachLocalImageFallback(detailCoverEl, book.cover);
            detailCoverEl.src = book.cover;
            document.getElementById("detailTitle").textContent = book.title;
            document.getElementById("detailAuthor").textContent = book.author;
            document.getElementById("detailRating").textContent = book.rating;
            document.getElementById("detailSynopsis").textContent = book.synopsis;
        }

        const favoriteButton = document.getElementById("favoriteButton");
        let favorites = JSON.parse(localStorage.getItem("favoriteBooks")) || [];

        function updateFavoriteBtn() {
            favorites = JSON.parse(localStorage.getItem("favoriteBooks")) || [];
            favoriteButton.textContent = favorites.includes(bookId)
                ? "♥ Saved in Favorite"
                : "♡ Add to Favorite";
        }

        if (favoriteButton) {
            updateFavoriteBtn();
            favoriteButton.addEventListener("click", () => {
                favorites = JSON.parse(localStorage.getItem("favoriteBooks")) || [];
                const idx = favorites.indexOf(bookId);
                if (idx !== -1) {
                    favorites.splice(idx, 1);
                } else {
                    favorites.push(bookId);
                }
                localStorage.setItem("favoriteBooks", JSON.stringify(favorites));
                updateFavoriteBtn();
            });
        }

        const borrowerNameInput = document.getElementById("borrowerName");
        const borrowerIdInput = document.getElementById("borrowerId");
        const borrowerPhoneInput = document.getElementById("borrowerPhone");
        const borrowDateInput = document.getElementById("borrowDate");
        const returnDateInput = document.getElementById("returnDate");
        const borrowButton = document.getElementById("borrowButton");
        const borrowStatus = document.getElementById("borrowStatus");
        const bookStockInfo = document.getElementById("bookStockInfo");

        function calculateReturnDate(startDateStr) {
            const date = new Date(startDateStr);
            date.setDate(date.getDate() + 7);
            return date.toISOString().split("T")[0];
        }

        if (borrowDateInput && returnDateInput && borrowButton) {
            const today = getTodayDateStr();
            borrowDateInput.value = today;
            returnDateInput.value = calculateReturnDate(today);

            borrowDateInput.addEventListener("change", () => {
                if (borrowDateInput.value) {
                    returnDateInput.value = calculateReturnDate(borrowDateInput.value);
                }
            });

            function setInputsDisabled(disabled) {
                if (borrowerNameInput) borrowerNameInput.disabled = disabled;
                if (borrowerIdInput) borrowerIdInput.disabled = disabled;
                if (borrowerPhoneInput) borrowerPhoneInput.disabled = disabled;
                if (borrowDateInput) borrowDateInput.disabled = disabled;
            }

            function renderLoanUI() {
                const currentStock = getStock(bookId);
                const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
                const existingLoan = borrowedBooks.find(item => item.id === bookId);

                if (bookStockInfo) {
                    bookStockInfo.textContent = currentStock > 0
                        ? `📦 Sisa Stok: ${currentStock} / ${MAX_STOCK} buku`
                        : `❌ Stok Habis (0 / ${MAX_STOCK} buku)`;
                }

                if (existingLoan) {
                    const maskedName = censorText(existingLoan.borrowerName, 2, 0);
                    const maskedId = censorText(existingLoan.borrowerId, 2, 2);
                    const maskedPhone = censorText(existingLoan.borrowerPhone, 4, 2);
                    const lateInfo = calculateLateInfo(existingLoan.returnDate);

                    if (borrowerNameInput) borrowerNameInput.value = maskedName;
                    if (borrowerIdInput) borrowerIdInput.value = maskedId;
                    if (borrowerPhoneInput) borrowerPhoneInput.value = maskedPhone;
                    borrowDateInput.value = existingLoan.borrowDate;
                    returnDateInput.value = existingLoan.returnDate;
                    setInputsDisabled(true);

                    let lateHtml = "";
                    if (lateInfo.isLate) {
                        lateHtml = `<br><span style="color: #c0392b;">⚠️ Terlambat ${lateInfo.lateDays} Hari (Denda: ${formatRupiah(lateInfo.fine)})</span>`;
                    }

                    borrowStatus.innerHTML = `✅ Dipinjam oleh <b>${maskedName}</b> (${maskedId})<br>📅 ${existingLoan.borrowDate} s/d ${existingLoan.returnDate}${lateHtml}<br><small style="color:#666;">*Klik tombol "Kembalikan Buku" di bawah untuk membuka kembali form peminjaman.</small>`;
                    borrowButton.textContent = "🔄 Kembalikan Buku";
                    borrowButton.disabled = false;
                    borrowButton.style.opacity = "1";
                } else if (currentStock <= 0) {
                    setInputsDisabled(true);
                    borrowStatus.textContent = "Maaf, stok buku ini sedang kosong.";
                    borrowButton.textContent = "Stok Habis";
                    borrowButton.disabled = true;
                    borrowButton.style.opacity = "0.6";
                } else {
                    setInputsDisabled(false);
                    borrowButton.textContent = "📚 Pinjam Novel Ini";
                    borrowButton.disabled = false;
                    borrowButton.style.opacity = "1";
                }
            }

            renderLoanUI();

            borrowButton.addEventListener("click", () => {
                let borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
                const index = borrowedBooks.findIndex(item => item.id === bookId);
                const currentStock = getStock(bookId);

                if (index !== -1) {
                    const returnedItem = borrowedBooks[index];
                    saveToLoanHistory(returnedItem);

                    borrowedBooks.splice(index, 1);
                    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));
                    updateStock(bookId, currentStock + 1);
                    if (borrowerNameInput) borrowerNameInput.value = "";
                    if (borrowerIdInput) borrowerIdInput.value = "";
                    if (borrowerPhoneInput) borrowerPhoneInput.value = "";
                    borrowStatus.textContent = "✅ Buku berhasil dikembalikan & tercatat di riwayat!";
                } else {
                    if (currentStock <= 0) {
                        alert("Stok buku habis!");
                        return;
                    }

                    const borrowerName = borrowerNameInput ? borrowerNameInput.value.trim() : "";
                    const borrowerId = borrowerIdInput ? borrowerIdInput.value.trim() : "";
                    const borrowerPhone = borrowerPhoneInput ? borrowerPhoneInput.value.trim() : "";

                    if (!borrowerName || !borrowerId || !borrowerPhone) {
                        alert("Harap lengkapi Nama Peminjam, NIM/ID Anggota, dan No. HP terlebih dahulu!");
                        return;
                    }

                    const loanData = {
                        id: bookId,
                        title: book ? book.title : document.getElementById("detailTitle").textContent,
                        author: book ? book.author : document.getElementById("detailAuthor").textContent,
                        cover: book ? book.cover : document.getElementById("detailCover").src,
                        borrowerName: borrowerName,
                        borrowerId: borrowerId,
                        borrowerPhone: borrowerPhone,
                        borrowDate: borrowDateInput.value,
                        returnDate: returnDateInput.value
                    };

                    borrowedBooks.push(loanData);
                    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));
                    updateStock(bookId, currentStock - 1);
                }

                renderLoanUI();
            });
        }

        const reviewRatingInput = document.getElementById("reviewRating");
        const reviewCommentInput = document.getElementById("reviewComment");
        const submitReviewBtn = document.getElementById("submitReviewBtn");
        const reviewList = document.getElementById("reviewList");
        const emptyReviewText = document.getElementById("emptyReviewText");

        function renderReviews() {
            if (!reviewList) return;
            const allReviews = JSON.parse(localStorage.getItem("bookReviews")) || {};
            const bookReviews = allReviews[bookId] || [];
            const currentUser = localStorage.getItem("booklyUser") || "buku";

            reviewList.innerHTML = "";

            if (bookReviews.length === 0) {
                if (emptyReviewText) emptyReviewText.style.display = "block";
                return;
            }

            if (emptyReviewText) emptyReviewText.style.display = "none";

            bookReviews.forEach((rev, index) => {
                const stars = "⭐".repeat(Number(rev.rating));
                const deleteBtnHtml = (rev.user === currentUser)
                    ? `<button type="button" onclick="deleteBookReview('${bookId}', ${index})" style="background: transparent; border: none; color: #c0392b; font-size: 0.85em; cursor: pointer; font-weight: bold;">🗑️ Hapus</button>`
                    : "";

                const item = document.createElement("div");
                item.style.cssText = "padding: 14px; margin-bottom: 12px; border-radius: 12px; border: 1px solid #e6b8c4; background-color: rgba(255, 255, 255, 0.05);";
                item.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <div>
                            <strong>👤 ${rev.user}</strong>
                            <span style="margin-left: 8px; font-size: 0.9em;">${stars} (${rev.rating}/5)</span>
                        </div>
                        <div>
                            <small style="color: #888; margin-right: 10px;">${rev.date}</small>
                            ${deleteBtnHtml}
                        </div>
                    </div>
                    <p style="margin: 0; line-height: 1.5;">${rev.comment}</p>
                `;
                reviewList.appendChild(item);
            });
        }

        if (submitReviewBtn) {
            renderReviews();

            submitReviewBtn.addEventListener("click", () => {
                const comment = reviewCommentInput ? reviewCommentInput.value.trim() : "";
                const rating = reviewRatingInput ? reviewRatingInput.value : "5";

                if (!comment) {
                    alert("Harap tulis komentar ulasan terlebih dahulu!");
                    return;
                }

                const allReviews = JSON.parse(localStorage.getItem("bookReviews")) || {};
                if (!allReviews[bookId]) allReviews[bookId] = [];

                allReviews[bookId].unshift({
                    user: localStorage.getItem("booklyUser") || "buku",
                    rating: rating,
                    comment: comment,
                    date: getTodayDateStr()
                });

                localStorage.setItem("bookReviews", JSON.stringify(allReviews));
                if (reviewCommentInput) reviewCommentInput.value = "";
                renderReviews();
            });
        }
    }

    const favoriteContainer = document.getElementById("favoriteContainer");
    const emptyFavorite = document.getElementById("emptyFavorite");

    if (favoriteContainer) {
        const favorites = JSON.parse(localStorage.getItem("favoriteBooks")) || [];
        if (favorites.length > 0) {
            if (emptyFavorite) emptyFavorite.style.display = "none";

            favorites.forEach(id => {
                const book = booksData[id];
                if (book) {
                    const card = document.createElement("div");
                    card.className = "book-card";
                    card.addEventListener("click", () => window.openDetail(id));
                    card.innerHTML = `
                        <div class="book-cover">
                            <img src="${book.cover}" alt="${book.title}">
                        </div>
                        <h3>${book.title}</h3>
                        <p>${book.author}</p>
                        <p>${book.rating}</p>
                    `;
                    attachLocalImageFallback(card.querySelector("img"), book.cover);
                    favoriteContainer.appendChild(card);
                }
            });
        }
    }

    const borrowedContainer = document.getElementById("borrowedContainer");
    const emptyBorrowed = document.getElementById("emptyBorrowed");

    if (borrowedContainer) {
        const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

        if (borrowedBooks.length > 0) {
            if (emptyBorrowed) emptyBorrowed.style.display = "none";

            borrowedBooks.forEach(book => {
                const maskedName = censorText(book.borrowerName, 2, 0);
                const maskedId = censorText(book.borrowerId, 2, 2);
                const maskedPhone = censorText(book.borrowerPhone, 4, 2);
                const lateInfo = calculateLateInfo(book.returnDate);
                const coverSrc = (booksData[book.id] && booksData[book.id].cover) ? booksData[book.id].cover : book.cover;

                const statusBadgeHtml = lateInfo.isLate
                    ? `<div style="margin: 8px 0; padding: 6px 8px; border-radius: 8px; background-color: rgba(192, 57, 43, 0.15); border: 1px solid #c0392b; color: #ff6b6b; font-size: 0.85em; font-weight: bold;">
                           ⚠️ Terlambat ${lateInfo.lateDays} Hari<br>
                           💸 Estimasi Denda: ${formatRupiah(lateInfo.fine)}
                       </div>`
                    : `<div style="margin: 8px 0; padding: 5px 8px; border-radius: 8px; background-color: rgba(74, 124, 89, 0.15); border: 1px solid #4a7c59; color: #52b788; font-size: 0.84em; font-weight: bold;">
                           ✅ Masa Pinjam Aktif
                       </div>`;

                const card = document.createElement("div");
                card.className = "book-card";
                card.innerHTML = `
                    <div class="book-cover" onclick="openDetail('${book.id}')">
                        <img src="${coverSrc}" alt="${book.title}">
                    </div>
                    <h3 onclick="openDetail('${book.id}')">${book.title}</h3>
                    <p>${book.author}</p>
                    ${statusBadgeHtml}
                    <hr style="margin: 8px 0; border-color: #f0d4dc;">
                    <p style="font-size: 0.88em;">👤 Peminjam: <b>${maskedName}</b></p>
                    <p style="font-size: 0.85em;">🆔 ID/NIM: ${maskedId}</p>
                    <p style="font-size: 0.85em;">📱 No. HP: ${maskedPhone}</p>
                    <p style="font-size: 0.88em; margin-top: 4px;">📅 Pinjam: <b>${book.borrowDate}</b></p>
                    <p style="font-size: 0.88em; color: #9b5265;">⏳ Kembali: <b>${book.returnDate}</b></p>
                    <button type="button" onclick="returnBookFromCard('${book.id}')" style="margin-top: 10px; width: 100%; padding: 7px; border-radius: 8px; border: none; background-color: #9b5265; color: white; font-weight: bold; cursor: pointer;">
                        🔄 Kembalikan Buku
                    </button>
                `;
                attachLocalImageFallback(card.querySelector("img"), coverSrc);
                borrowedContainer.appendChild(card);
            });
        }
    }

    const historyContainer = document.getElementById("historyContainer");
    const emptyHistory = document.getElementById("emptyHistory");

    if (historyContainer) {
        const loanHistory = JSON.parse(localStorage.getItem("loanHistory")) || [];

        if (loanHistory.length > 0) {
            if (emptyHistory) emptyHistory.style.display = "none";

            loanHistory.forEach(item => {
                const maskedName = censorText(item.borrowerName, 2, 0);
                const maskedId = censorText(item.borrowerId, 2, 2);
                const coverSrc = (booksData[item.id] && booksData[item.id].cover) ? booksData[item.id].cover : item.cover;

                const historyBadge = item.lateDays > 0
                    ? `<span style="display: inline-block; margin: 6px 0; padding: 4px 8px; border-radius: 6px; background-color: rgba(192, 57, 43, 0.15); color: #ff6b6b; font-size: 0.82em; font-weight: bold;">
                           ⚠️ Telat ${item.lateDays} Hari (${formatRupiah(item.fine)})
                       </span>`
                    : `<span style="display: inline-block; margin: 6px 0; padding: 4px 8px; border-radius: 6px; background-color: rgba(74, 124, 89, 0.15); color: #52b788; font-size: 0.82em; font-weight: bold;">
                           ✔ Dikembalikan Tepat Waktu
                       </span>`;

                const card = document.createElement("div");
                card.className = "book-card";
                card.addEventListener("click", () => window.openDetail(item.id));
                card.innerHTML = `
                    <div class="book-cover">
                        <img src="${coverSrc}" alt="${item.title}">
                    </div>
                    <h3>${item.title}</h3>
                    <p>${item.author}</p>
                    ${historyBadge}
                    <hr style="margin: 8px 0; border-color: #f0d4dc;">
                    <p style="font-size: 0.86em;">👤 Peminjam: <b>${maskedName}</b> (${maskedId})</p>
                    <p style="font-size: 0.85em;">📅 Pinjam: <b>${item.borrowDate}</b></p>
                    <p style="font-size: 0.85em;">⏳ Tenggat: <b>${item.returnDate}</b></p>
                    <p style="font-size: 0.85em; color: #52b788;">✅ Dikembalikan: <b>${item.actualReturnDate}</b></p>
                `;
                attachLocalImageFallback(card.querySelector("img"), coverSrc);
                historyContainer.appendChild(card);
            });
        }
    }
});