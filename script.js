var kitoblar = [
    { id:1,  title:"Munosib ota-ona bo'lmoq",      author:"Ivan Turgenev",       janr:"Badiiy adabiyot", narx:45000,  reyting:4.8, rang:"#1e3a5f",  img:"https://backend.book.uz/user-api/img/img-file-9b4ad3de188df0c9e2eb8ec945e3ed65.jpg" },
    { id:2,  title:"1984",                author:"George Orwell",       janr:"Fantastika",      narx:55000,  reyting:4.9, rang:"#2d1b4e",  img:"https://cdn.litres.ru/pub/c/cover_415/63756166.webp" },
    { id:3,  title:"Kichkina shahzoda",   author:"A. de Saint-Exupery", janr:"Bolalar",         narx:32000,  reyting:4.7, rang:"#1a4a2e",  img:"https://files.itv.uz/uploads/content/poster/2023/01/18/c36fbcac8745a3b0167879a46a793492-q-700x1002.jpeg" },
    { id:4,  title:"Urush va tinchlik",   author:"Lev Tolstoy",         janr:"Tarix",           narx:120000, reyting:4.8, rang:"#2a1a00",  img:"https://basket-19.wbbasket.ru/vol3200/part320055/320055690/images/big/1.webp" },
    { id:5,  title:"Cho'lpon",                author:"",       janr:"Badiiy",      narx:62000,  reyting:4.9, rang:"#3d2e1a",  img:"https://images.uzum.uz/cp6dv4j6eisk548amss0/original.jpg" },
    { id:6,  title:"Jinoyat va jazo",     author:"F. Dostoyevskiy",     janr:"Badiiy adabiyot", narx:58000,  reyting:4.8, rang:"#1a1a2e",  img:"https://images.uzum.uz/d37ooqt2llnbilep6mng/original.jpg" },
    { id:7,  title:"O'qi",    author:"Peter Drucker",       janr:"Badiiy",          narx:75000,  reyting:4.6, rang:"#0d3b4f",  img:"https://basket-12.wbbasket.ru/vol1730/part173000/173000394/images/big/1.webp" },
    { id:8,  title:"Sapiens",             author:"Yuval Noah Harari",   janr:"Ilm-fan",         narx:85000,  reyting:4.7, rang:"#1a3a1a",  img:"https://ir.ozone.ru/s3/multimedia-1-6/7315563138.jpg" },
    { id:9,  title:"Buyuk Getsbi",        author:"F. Scott Fitzgerald", janr:"Badiiy adabiyot", narx:42000,  reyting:4.5, rang:"#2e1a00",  img:"https://backend.book.uz/user-api/img/img-file-ca8e117ae5acbbbb265a142ffda55599.jpg" },
    { id:10, title:"Python dasturlash",   author:"Jeyi Chan",           janr:"Texnologiya",     narx:95000,  reyting:4.6, rang:"#1a2e4a",  img:"https://cdn.asaxiy.uz/asaxiy-content/product/items/desktop/ff2cc3b8c7caeaa068f2abbc234583f52022020916312686878OHxzCQnNjP.png.webp" },
    { id:11, title:"Sherlock Holmes",     author:"A. Conan Doyle",      janr:"Detektiv",        narx:48000,  reyting:4.7, rang:"#1a1a1a",  img:"https://main-cdn.sbermegamarket.ru/big1/hlr-system/121/210/590/662/018/10/600019054144b0.jpg" },
    { id:12, title:"Men bolardim",        author:"Michelle Obama",      janr:"Biografiya",      narx:72000,  reyting:4.9, rang:"#1e3a2e",  img:"https://images.uzum.uz/d3thr0lsp2tj49o6gt6g/original.jpg"},
    { id:13, title:"Drive",               author:"Daniel H. Pink",      janr:"Psixologiya",     narx:52000,  reyting:4.3, rang:"#3a1a00",  img:"https://ir.ozone.ru/s3/multimedia-1-i/6918377526.jpg" },
    { id:14, title:"Kichkina xonimlar",   author:"Louisa May Alcott",   janr:"Romantika",       narx:38000,  reyting:4.4, rang:"#4a1a2e",  img:"https://backend.book.uz/user-api/img/img-file-4ca73114e051b8f449505af5d11c73d2.jpg" },
    { id:15, title:"Sherlar toplami",     author:"Alisher Navoiy",      janr:"Poeziya",         narx:35000,  reyting:4.9, rang:"#4a2e00",  img:"https://avatars.mds.yandex.net/get-mpic/13455428/2a0000019bb7bcf75fd434e4a437b88c27bf/orig" },
    { id:16, title:"Startup dunyosi",     author:"Eric Ries",           janr:"Biznes",          narx:82000,  reyting:4.4, rang:"#2e1a3a",  img:"https://cdn.litres.ru/pub/c/cover_415/42762390.webp" },
    { id:17, title:"Ruhiyat ilmi",        author:"Daniel Kahneman",     janr:"Psixologiya",     narx:78000,  reyting:4.7, rang:"#3a0a1a",  img:"https://ir.ozone.ru/s3/multimedia-8/6797208428.jpg" },
    { id:18, title:"Falakiyot",           author:"Carl Sagan",          janr:"Ilm-fan",         narx:65000,  reyting:4.6, rang:"#0a0a2e",  img:"https://ir.ozone.ru/s3/multimedia-1-a/7229631070.jpg" },
    { id:19, title:"NIMA",                author:"QAhhor",              janr:"Biznes",          narx:10000,  reyting:5.0, rang:"#9733",              img:"https://avatars.mds.yandex.net/i?id=9a3b163b35128bfacc9ab807aa5d9e904a4187af-4291891-images-thumbs&n=13"}
];

var activeCategory = "Barchasi";
var maxPrice = 200000;
var nextId = 20;
var isLoggedIn = false;
var ADMIN_USER = "admin";
var ADMIN_PASS = "1234";
var isRegistered = false;
var pendingModalId = null;
var pendingImg = null;

// SAVATGA QO'SHISH TEKSHiruvi
function addToCart(event, bookTitle, bookId) {
    event.stopPropagation(); 
    if (!isRegistered) {
        openRegister(bookId);
    } else {
        alert('"' + bookTitle + '" savatga qo\'shildi!');
    }
}

// REGISTRATION
function openRegister(bookId) {
    pendingModalId = bookId;
    document.getElementById("regUsername").value = "";
    document.getElementById("regEmail").value = "";
    var errEl = document.getElementById("registerErr");
    errEl.style.display = "none";
    errEl.textContent = "";
    document.getElementById("registerOverlay").classList.add("open");
    setTimeout(function(){ document.getElementById("regUsername").focus(); }, 80);
}

function closeRegister() {
    document.getElementById("registerOverlay").classList.remove("open");
    pendingModalId = null;
}

function doRegister() {
    var username = document.getElementById("regUsername").value.trim();
    var email = document.getElementById("regEmail").value.trim();
    var errEl = document.getElementById("registerErr");

    if (!username) {
        errEl.textContent = "Iltimos, username kiriting!";
        errEl.style.display = "block";
        return;
    }
    if (!email) {
        errEl.textContent = "Iltimos, email kiriting!";
        errEl.style.display = "block";
        return;
    }
    if (!email.endsWith("@email.com")) {
        errEl.textContent = "Email @email.com bilan tugashi kerak!";
        errEl.style.display = "block";
        return;
    }

    isRegistered = true;
    document.getElementById("userNameDisplay").textContent = username;
    document.getElementById("userBtn").style.display = "inline-block";
    document.getElementById("logoutUserBtn").style.display = "inline-block";
    var id = pendingModalId;
    document.getElementById("registerOverlay").classList.remove("open");
    pendingModalId = null;
    if (id !== null) openModal(id);
}

document.getElementById("registerOverlay").addEventListener("click", function(e) {
    if (e.target === this) closeRegister();
});

function logoutUser() {
    isRegistered = false;
    document.getElementById("userBtn").style.display = "none";
    document.getElementById("logoutUserBtn").style.display = "none";
    document.getElementById("userNameDisplay").textContent = "";
}

function showUserInfo() {
    var name = document.getElementById("userNameDisplay").textContent;
    alert("Siz " + name + " sifatida kirgansiz.");
}

// THEME
function toggleTheme() {
    var html = document.documentElement;
    if (html.getAttribute("data-theme") === "dark") {
        html.setAttribute("data-theme", "light");
        document.getElementById("themeBtn").textContent = "Dark";
    } else {
        html.setAttribute("data-theme", "dark");
        document.getElementById("themeBtn").textContent = "Light";
    }
}

// LOGIN
function openAdmin() {
    if (isLoggedIn) {
        document.getElementById("adminOverlay").classList.add("open");
        renderPriceTable();
    } else {
        document.getElementById("loginUser").value = "";
        document.getElementById("loginPass").value = "";
        document.getElementById("loginErr").style.display = "none";
        document.getElementById("loginOverlay").classList.add("open");
        setTimeout(function(){ document.getElementById("loginUser").focus(); }, 80);
    }
}

function closeLogin() {
    document.getElementById("loginOverlay").classList.remove("open");
}

function doLogin() {
    var u = document.getElementById("loginUser").value.trim();
    var p = document.getElementById("loginPass").value;
    if (u === ADMIN_USER && p === ADMIN_PASS) {
        isLoggedIn = true;
        closeLogin();
        document.getElementById("adminOverlay").classList.add("open");
        renderPriceTable();
    } else {
        document.getElementById("loginErr").style.display = "block";
        document.getElementById("loginPass").value = "";
        document.getElementById("loginPass").focus();
    }
}

function logoutAdmin() {
    isLoggedIn = false;
    closeAdmin();
}

function closeAdmin() {
    document.getElementById("adminOverlay").classList.remove("open");
}

document.getElementById("adminOverlay").addEventListener("click", function(e) {
    if (e.target === this) closeAdmin();
});

// ADMIN TABS
function switchTab(name, btn) {
    document.querySelectorAll(".a-section").forEach(function(s){ s.classList.remove("active"); });
    document.querySelectorAll(".a-tab").forEach(function(b){ b.classList.remove("active"); });
    document.getElementById("tab-" + name).classList.add("active");
    btn.classList.add("active");
    if (name === "prices") renderPriceTable();
}

// IMAGE PREVIEW
function previewImg(input) {
    if (!input.files || !input.files[0]) return;
    var reader = new FileReader();
    reader.onload = function(e) {
        pendingImg = e.target.result;
        var prev = document.getElementById("imgPreview");
        prev.src = pendingImg;
        prev.style.display = "block";
        document.getElementById("uploadHint").textContent = input.files[0].name;
    };
    reader.readAsDataURL(input.files[0]);
}

// SAVE BOOK
function saveBook() {
    var title   = document.getElementById("f_title").value.trim();
    var author  = document.getElementById("f_author").value.trim();
    var janr    = document.getElementById("f_janr").value;
    var narx    = parseInt(document.getElementById("f_narx").value);
    var reyting = parseFloat(document.getElementById("f_reyting").value);
    var rang    = document.getElementById("f_rang").value;

    if (!title || !author || !janr || isNaN(narx) || isNaN(reyting)) {
        alert("Iltimos, barcha maydonlarni to'ldiring!");
        return;
    }
    if (reyting < 1 || reyting > 5) {
        alert("Reyting 1 dan 5 orasida bo'lishi kerak!");
        return;
    }

    kitoblar.push({ id: nextId++, title: title, author: author, janr: janr, narx: narx, reyting: reyting, rang: rang, img: pendingImg });

    document.getElementById("f_title").value = "";
    document.getElementById("f_author").value = "";
    document.getElementById("f_janr").value = "";
    document.getElementById("f_narx").value = "";
    document.getElementById("f_reyting").value = "";
    document.getElementById("f_rang").value = "#1e3a5f";
    document.getElementById("f_img").value = "";
    document.getElementById("imgPreview").style.display = "none";
    document.getElementById("uploadHint").textContent = "Rasm tanlash uchun bosing (JPG, PNG)";
    pendingImg = null;

    var ok = document.getElementById("addOk");
    ok.style.display = "block";
    setTimeout(function(){ ok.style.display = "none"; }, 2500);

    buildCatalog();
    buildGenreCheckboxes();
    renderBooks();
}

// PRICE TABLE
function renderPriceTable() {
    var q = document.getElementById("priceSearch").value.toLowerCase();
    var tbody = document.getElementById("priceTableBody");
    tbody.innerHTML = "";
    for (var i = 0; i < kitoblar.length; i++) {
        var k = kitoblar[i];
        if (q && k.title.toLowerCase().indexOf(q) === -1 && k.author.toLowerCase().indexOf(q) === -1) continue;
        var tr = document.createElement("tr");
        var kid = k.id;
        tr.innerHTML =
            "<td><b>" + k.title + "</b></td>" +
            "<td>" + k.author + "</td>" +
            "<td>" + k.janr + "</td>" +
            "<td style='color:rgb(20,86,172);font-weight:bold'>" + k.narx.toLocaleString() + " so'm</td>" +
            "<td><input class='price-inp' id='np_" + kid + "' type='number' value='" + k.narx + "' min='0' step='1000'></td>" +
            "<td><button class='btn-save-price' onclick='savePrice(" + kid + ")'>Saqlash</button></td>";
        tbody.appendChild(tr);
    }
}

function savePrice(id) {
    var val = parseInt(document.getElementById("np_" + id).value);
    if (isNaN(val) || val < 0) { alert("To'g'ri narx kiriting!"); return; }
    for (var i = 0; i < kitoblar.length; i++) {
        if (kitoblar[i].id === id) { kitoblar[i].narx = val; break; }
    }
    renderBooks();
    renderPriceTable();
}

// CATALOG
function buildCatalog() {
    var janrlar = ["Barchasi"];
    for (var i = 0; i < kitoblar.length; i++) {
        if (janrlar.indexOf(kitoblar[i].janr) === -1) janrlar.push(kitoblar[i].janr);
    }
    var wrap = document.getElementById("catalogButtons");
    wrap.innerHTML = "";
    for (var i = 0; i < janrlar.length; i++) {
        var btn = document.createElement("button");
        btn.className = "cat-btn" + (janrlar[i] === activeCategory ? " active" : "");
        btn.textContent = janrlar[i];
        btn.setAttribute("data-v", janrlar[i]);
        btn.onclick = function() {
            activeCategory = this.getAttribute("data-v");
            buildCatalog();
            renderBooks();
        };
        wrap.appendChild(btn);
    }
}

function buildGenreCheckboxes() {
    var wrap = document.getElementById("genreFilters");
    wrap.innerHTML = "";
    var uniq = [];
    for (var i = 0; i < kitoblar.length; i++) {
        if (uniq.indexOf(kitoblar[i].janr) === -1) uniq.push(kitoblar[i].janr);
    }
    for (var j = 0; j < uniq.length; j++) {
        var lbl = document.createElement("label");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.value = uniq[j];
        cb.style.marginRight = "5px";
        cb.onchange = function(){ renderBooks(); };
        lbl.appendChild(cb);
        lbl.appendChild(document.createTextNode(uniq[j]));
        wrap.appendChild(lbl);
    }
}

function updatePriceFilter(val) {
    maxPrice = parseInt(val);
    document.getElementById("priceLabel").textContent = parseInt(val).toLocaleString("uz-UZ");
    renderBooks();
}

// KITOB MODAL
function openModal(id) {
    var k = null;
    for (var i = 0; i < kitoblar.length; i++) {
        if (kitoblar[i].id === id) { k = kitoblar[i]; break; }
    }
    if (!k) return;

    // Cover
    var coverEl = document.getElementById("modalCover");
    if (k.img) {
        coverEl.innerHTML = '<img src="' + k.img + '" alt="' + k.title + '">';
    } else {
        coverEl.innerHTML = '<div class="modal-cover-placeholder" style="background:' + k.rang + '">' +
            '<p class="cp-title">' + k.title + '</p>' +
            '<p class="cp-author">' + k.author + '</p>' +
            '</div>';
    }

    document.getElementById("modalJanr").textContent = k.janr;
    document.getElementById("modalTitle").textContent = k.title;
    document.getElementById("modalAuthor").textContent = k.author ? "Muallif: " + k.author : "";
    document.getElementById("modalPrice").textContent = k.narx.toLocaleString() + " so'm";

    // Stars
    var stars = "";
    for (var s = 1; s <= 5; s++) stars += s <= Math.round(k.reyting) ? "&#9733;" : "&#9734;";
    document.getElementById("modalStars").innerHTML = stars + '<span>(' + k.reyting + ' / 5)</span>';

    // Desc
    document.getElementById("modalDesc").textContent = k.desc || "";

    // Savat btn
    document.getElementById("modalSavatBtn").onclick = function(e) {
        if (!isRegistered) {
            closeModal();
            openRegister(k.id);
        } else {
            alert('"' + k.title + '" savatga qo\'shildi!');
            closeModal();
        }
    };

    document.getElementById("bookModal").classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("bookModal").classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("bookModal").addEventListener("click", function(e) {
    if (e.target === this) closeModal();
});

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeModal();
});

function renderBooks() {
    var query = document.getElementById("searchInput").value.toLowerCase();
    var sortVal = document.getElementById("sortSelect").value;

    var checkedGenres = [];
    document.querySelectorAll("#genreFilters input:checked").forEach(function(cb){ checkedGenres.push(cb.value); });

    var checkedRatings = [];
    document.querySelectorAll("input[value='4'], input[value='3']").forEach(function(cb){
        if (cb.checked) checkedRatings.push(parseFloat(cb.value));
    });

    var filtered = kitoblar.filter(function(k) {
        if (activeCategory !== "Barchasi" && k.janr !== activeCategory) return false;
        if (checkedGenres.length > 0 && checkedGenres.indexOf(k.janr) === -1) return false;
        if (k.narx > maxPrice) return false;
        if (checkedRatings.length > 0) {
            var ok = checkedRatings.some(function(r){ return k.reyting >= r; });
            if (!ok) return false;
        }
        if (query && k.title.toLowerCase().indexOf(query) === -1 && k.author.toLowerCase().indexOf(query) === -1) return false;
        return true;
    });

    if (sortVal === "narx-asc") filtered.sort(function(a,b){ return a.narx - b.narx; });
    else if (sortVal === "narx-desc") filtered.sort(function(a,b){ return b.narx - a.narx; });
    else if (sortVal === "reyting") filtered.sort(function(a,b){ return b.reyting - a.reyting; });

    document.getElementById("resultInfo").textContent = filtered.length + " ta kitob topildi";

    var wrap = document.getElementById("booksWrapper");
    if (filtered.length === 0) {
        wrap.innerHTML = "<p style='color:var(--text-muted);padding:20px;font-size:14px'>Hech qanday kitob topilmadi</p>";
        return;
    }

    wrap.innerHTML = "";
    filtered.forEach(function(k) {
        var stars = "";
        for (var s = 1; s <= 5; s++) stars += s <= Math.round(k.reyting) ? "&#9733;" : "&#9734;";

        var coverHtml;
        if (k.img) {
            coverHtml = '<div class="book-cover" style="padding:0"><img src="' + k.img + '" alt="' + k.title + '"></div>';
        } else {
            coverHtml = '<div class="book-cover" style="background:' + k.rang + '">' +
                '<p class="title-text">' + k.title + '</p>' +
                '<p class="author-text">' + k.author + '</p>' +
                '</div>';
        }

        var card = document.createElement("div");
        card.className = "book-card";
        card.setAttribute("data-id", k.id);
        card.onclick = (function(bookId) {
            return function() { openModal(bookId); };
        })(k.id);
        card.innerHTML = coverHtml +
            '<div class="book-info">' +
                '<span class="janr-badge">' + k.janr + '</span>' +
                '<h6>' + k.title + '</h6>' +
                '<p class="author">' + k.author + '</p>' +
                '<div class="stars">' + stars + ' <span style="color:var(--text-muted);font-size:11px">(' + k.reyting + ')</span></div>' +
                '<div class="narx">' + k.narx.toLocaleString() + " so'm</div>" +
                '<button class="btn-savat" onclick="addToCart(event, \'' + k.title.replace(/'/g, "\\'") + '\', ' + k.id + ')">Savatga qo\'shish</button>' +
            '</div>';
        wrap.appendChild(card);
    });
}

function clearAll() {
    activeCategory = "Barchasi";
    maxPrice = 200000;
    document.getElementById("priceRange").value = 200000;
    document.getElementById("priceLabel").textContent = "200 000";
    document.getElementById("searchInput").value = "";
    document.getElementById("sortSelect").value = "default";
    document.querySelectorAll("input[type=checkbox]").forEach(function(cb){ cb.checked = false; });
    buildCatalog();
    renderBooks();
}

document.getElementById("searchInput").addEventListener("keyup", renderBooks);

buildCatalog();
buildGenreCheckboxes();
renderBooks();