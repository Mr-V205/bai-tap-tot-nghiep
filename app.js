// MOVIE AND CINEMA DATA
const movies = [
  {
    id: 0, 
    title: "Dune: Part Two", 
    year: "2024", 
    rating: "8.5", 
    quality: "4K", 
    duration: "2h 46m",
    genre: ["scifi", "action"], 
    ageLimit: "T13",
    desc: "Paul Atreides liên minh với người Fremen trong hành trình phục thù những kẻ đã tiêu diệt gia đình mình. Một sử thi vũ trụ hùng tráng về quyền lực và số phận.",
    cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    poster: "https://image.tmdb.org/t/p/w342/d5NXSklpcvkCgnpLIOupORbIZnq.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/8pjWz3NQpuZxP7Gh7kqoQzEBGtw.jpg",
    price: { normal: 95000, vip: 125000 },
    trailer: "https://www.youtube.com/embed/U2Qp5pL38zY"
  },
  {
    id: 1, 
    title: "Oppenheimer", 
    year: "2023", 
    rating: "8.9", 
    quality: "4K", 
    duration: "3h 0m",
    genre: ["drama", "action"], 
    ageLimit: "T18",
    desc: "Câu chuyện về nhà vật lý lý thuyết J. Robert Oppenheimer và cuộc đua chế tạo ra quả bom nguyên tử đầu tiên trong lịch sử nhân loại trong dự án Manhattan.",
    cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
    poster: "https://image.tmdb.org/t/p/w342/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nb3xI0bItBmV4GOBETgc0OcRGom.jpg",
    price: { normal: 105000, vip: 135000 },
    trailer: "https://www.youtube.com/embed/uYPbbksJxIg"
  },
  {
    id: 2, 
    title: "Alien: Romulus", 
    year: "2024", 
    rating: "7.1", 
    quality: "FHD", 
    duration: "1h 59m",
    genre: ["horror", "scifi"], 
    ageLimit: "T18",
    desc: "Trong khi lục soát một trạm vũ trụ bỏ hoang, một nhóm nhà du hành trẻ tuổi phải đối mặt với sinh vật săn mồi tàn bạo nhất trong vũ trụ.",
    cast: "Cailee Spaeny, David Jonsson, Archie Renaux",
    poster: "https://image.tmdb.org/t/p/w342/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
    price: { normal: 85000, vip: 115000 },
    trailer: "https://www.youtube.com/embed/x0XDEyvQESw"
  },
  {
    id: 3, 
    title: "Inside Out 2", 
    year: "2024", 
    rating: "7.8", 
    quality: "4K", 
    duration: "1h 40m",
    genre: ["animation", "comedy"], 
    ageLimit: "P",
    desc: "Riley bước vào tuổi thiếu niên khi những cảm xúc cũ phải đón chào một đồng nghiệp mới đầy bất ngờ tại phòng điều khiển: Sự Lo Lắng.",
    cast: "Amy Poehler, Maya Hawke, Kensington Tallman",
    poster: "https://image.tmdb.org/t/p/w342/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xg27NrXi7VXCGUr7MG75UqLl6Vg.jpg",
    price: { normal: 85000, vip: 115000 },
    trailer: "https://www.youtube.com/embed/LEjhYCcGUpQ"
  },
  {
    id: 4, 
    title: "Deadpool & Wolverine", 
    year: "2024", 
    rating: "7.9", 
    quality: "4K", 
    duration: "2h 8m",
    genre: ["action", "comedy"], 
    ageLimit: "T18",
    desc: "Deadpool bị lôi ra khỏi cuộc sống yên bình bởi Cơ quan Quản lý Phương sai Thời gian (TVA), buộc phải hợp tác với Wolverine để giải cứu dòng thời gian.",
    cast: "Ryan Reynolds, Hugh Jackman, Emma Corrin",
    poster: "https://image.tmdb.org/t/p/w342/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    price: { normal: 95000, vip: 125000 },
    trailer: "https://www.youtube.com/embed/73_1biulk6g"
  },
  {
    id: 5, 
    title: "Beetlejuice Beetlejuice", 
    year: "2024", 
    rating: "6.9", 
    quality: "FHD", 
    duration: "1h 44m",
    genre: ["comedy", "horror"], 
    ageLimit: "T13",
    desc: "Ba thế hệ của gia đình Deetz trở về quê nhà Winter River sau một bi kịch bất ngờ. Lydia phát hiện cổng đi vào Thế giới ngầm bị mở ra.",
    cast: "Michael Keaton, Winona Ryder, Jenna Ortega",
    poster: "https://image.tmdb.org/t/p/w342/kKgQzkUCnQmeTPkyIwHly2t6ZFI.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xi1VSt4pNRGSMPCzHhQcX7dYHiJ.jpg",
    price: { normal: 80000, vip: 110000 },
    trailer: "https://www.youtube.com/embed/As-vKW4Mcrc"
  },
  {
    id: 6, 
    title: "Gladiator II", 
    year: "2024", 
    rating: "7.4", 
    quality: "4K", 
    duration: "2h 28m",
    genre: ["action", "drama"], 
    ageLimit: "T18",
    desc: "Nhiều năm sau khi chứng kiến cái chết của Maximus, Lucius bị bắt làm nô lệ và buộc phải bước vào Đấu trường La Mã để chiến đấu giành lại tự do.",
    cast: "Paul Mescal, Pedro Pascal, Denzel Washington",
    poster: "https://image.tmdb.org/t/p/w342/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/euYIwmwkmz95mnXvuf3jLdDCk3G.jpg",
    price: { normal: 95000, vip: 125000 },
    trailer: "https://www.youtube.com/embed/g2M2rO5sBps"
  },
  {
    id: 7, 
    title: "Wicked", 
    year: "2024", 
    rating: "7.7", 
    quality: "4K", 
    duration: "2h 40m",
    genre: ["drama"], 
    ageLimit: "P",
    desc: "Câu chuyện chưa kể về phù thủy xứ Oz: Elphaba, một cô gái da xanh bị hiểu lầm, và Glinda, một cô nàng nổi tiếng, khám phá số phận đối lập của họ.",
    cast: "Cynthia Erivo, Ariana Grande, Jonathan Bailey",
    poster: "https://image.tmdb.org/t/p/w342/xDGbZ0JJ3mYaGKy4Nzd9Kph6M9L.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/uVlUu174iiKhsUGqnOSy46eIIMU.jpg",
    price: { normal: 90000, vip: 120000 },
    trailer: "https://www.youtube.com/embed/6COmYeLsz4c"
  }
];

const comingSoon = [
  {
    id: 8, 
    title: "Avatar 3: Fire and Ash", 
    year: "2025", 
    rating: "Pending", 
    quality: "IMAX", 
    duration: "~3h",
    genre: ["scifi", "action"], 
    ageLimit: "T13",
    desc: "Jake Sully và Neytiri gặp gỡ một bộ tộc Na'vi mới sống gần núi lửa - bộ tộc Tro bụi hung dữ thích gây chiến hơn các tộc khác.",
    cast: "Sam Worthington, Zoe Saldana, Sigourney Weaver",
    poster: "https://image.tmdb.org/t/p/w342/t9XkeegN9KFTHBJiU4AMl2m4gp8.jpg",
    price: { normal: 120000, vip: 150000 }
  },
  {
    id: 9, 
    title: "Captain America: Brave New World", 
    year: "2025", 
    rating: "Pending", 
    quality: "4K", 
    duration: "~2h",
    genre: ["action", "scifi"], 
    ageLimit: "T13",
    desc: "Sam Wilson chính thức gánh vác chiếc khiên Captain America mới, vướng vào một âm mưu ám sát tổng thống Mỹ đe dọa toàn cầu.",
    cast: "Anthony Mackie, Harrison Ford, Danny Ramirez",
    poster: "https://image.tmdb.org/t/p/w342/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg",
    price: { normal: 95000, vip: 125000 }
  },
  {
    id: 10, 
    title: "Mission: Impossible 8", 
    year: "2025", 
    rating: "Pending", 
    quality: "IMAX", 
    duration: "~2h 30m",
    genre: ["action"], 
    ageLimit: "T16",
    desc: "Ethan Hunt tiếp tục cuộc săn lùng trí tuệ nhân tạo The Entity nguy hiểm trước khi nó rơi vào tay kẻ xấu đe dọa trật tự thế giới.",
    cast: "Tom Cruise, Hayley Atwell, Ving Rhames",
    poster: "https://image.tmdb.org/t/p/w342/z53D72EAOxGRqdr7KXXWp9dJiDe.jpg",
    price: { normal: 105000, vip: 135000 }
  },
  {
    id: 11, 
    title: "Jurassic World Rebirth", 
    year: "2025", 
    rating: "Pending", 
    quality: "4K", 
    duration: "~2h",
    genre: ["action", "scifi"], 
    ageLimit: "T13",
    desc: "Ba năm sau sự kiện cuối cùng, loài người cố gắng tìm cách kiểm soát hệ sinh thái khủng long thích ứng hoàn toàn trên đất liền.",
    cast: "Scarlett Johansson, Jonathan Bailey, Rupert Friend",
    poster: "https://image.tmdb.org/t/p/w342/iADEb24GKEA2VBt0V9HXCUhCGW3.jpg",
    price: { normal: 90000, vip: 120000 }
  },
  {
    id: 12, 
    title: "Fantastic Four: First Steps", 
    year: "2025", 
    rating: "Pending", 
    quality: "IMAX", 
    duration: "~2h 20m",
    genre: ["action", "scifi"], 
    ageLimit: "T13",
    desc: "Bộ tứ Siêu đẳng gồm Reed, Sue, Johnny và Ben đối mặt với ác nhân Galactus khổng lồ và kẻ đưa tin bạc Silver Surfer.",
    cast: "Pedro Pascal, Vanessa Kirby, Joseph Quinn",
    poster: "https://image.tmdb.org/t/p/w342/Ae66n0r4HQcWLwYi2l6ZZLIXO5v.jpg",
    price: { normal: 95000, vip: 125000 }
  },
  {
    id: 13, 
    title: "Snow White", 
    year: "2025", 
    rating: "Pending", 
    quality: "4K", 
    duration: "~2h",
    genre: ["animation", "drama"], 
    ageLimit: "P",
    desc: "Phiên bản người đóng (Live-action) chuyển thể từ câu chuyện cổ tích kinh điển về nàng Bạch Tuyết và Bảy chú lùn của Disney.",
    cast: "Rachel Zegler, Gal Gadot, Ansu Kabia",
    poster: "https://image.tmdb.org/t/p/w342/oXtHD0MGKNU7HMcRDvBR43yFwL9.jpg",
    price: { normal: 85000, vip: 115000 }
  }
];

const cinemas = [
  { name: "CGV Vincom Nguyễn Chí Thanh", halls: ["IMAX Hall 1", "4DX Hall 2", "Dolby Hall 3"] },
  { name: "Lotte Cinema West Lake", halls: ["Premium Hall 1", "3D Hall 2", "Recliner Hall 3"] },
  { name: "BHD Star Vincom Phạm Ngọc Thạch", halls: ["IMAX Hall 1", "ScreenX Hall 2"] },
  { name: "Trung Tâm Chiếu Phim Quốc Gia", halls: ["4K Hall 1", "3D Hall 2"] },
  { name: "Beta Cinema Mỹ Đình", halls: ["Dolby Atmos 1", "2D Hall 2"] },
  { name: "CGV Aeon Mall Hà Đông", halls: ["Premium VIP 1", "3D Hall 2"] }
];

const showtimeSlots = ["09:30", "12:15", "15:00", "17:45", "20:30", "22:15"];

// Generate mock booked seats
const bookedSeatsDB = {
  // Key format: "movieId-dateIndex-cinemaName-hallName-time" -> Array of seat coordinates (e.g. "D5")
};

function getBookedSeats(movieId, dateIdx, cinemaName, hallName, time) {
  const key = `${movieId}-${dateIdx}-${cinemaName}-${hallName}-${time}`;
  if (!bookedSeatsDB[key]) {
    // Generate random booked seats if they don't exist
    const sample = ["A3", "A4", "B2", "B7", "C5", "C6", "D1", "D8", "E4", "E5", "F3", "F6", "H2", "H7"];
    // Shuffle and pick some
    bookedSeatsDB[key] = sample.filter(() => Math.random() > 0.4);
  }
  return bookedSeatsDB[key];
}

// APP STATE
let state = {
  // Navigation & slider
  currentHeroMovieIdx: 0,
  heroIntervalId: null,
  
  // Modals active state
  activeModal: null,
  
  // Auth state
  isLoggedIn: false,
  userName: "",
  
  // Search & Filter
  searchQuery: "",
  selectedGenre: "all",
  
  // Booking state
  bookingMovie: null,
  bookingStep: 1,
  selectedDateIdx: 0,
  selectedCinemaName: "",
  selectedHallName: "",
  selectedTimeSlot: "",
  selectedSeats: [], // Array of { id: "D5", row: "D", col: 5, isVip: true, price: 125000 }
  comboIdx: 1,
  comboName: "Combo 1 (1 bắp + 1 nước)",
  comboPrice: 45000,
  paymentMethod: "Thẻ Tín Dụng"
};

// HELPER: Format currency in Vietnamese Dong
function fmt(num) {
  return num.toLocaleString('vi-VN') + 'đ';
}

// INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
  renderMoviesList();
  initHeroSlider();
  initSearchInput();
});

// HERO AUTO-SLIDER
function initHeroSlider() {
  setHeroMovie(0);
  startHeroRotation();
}

function startHeroRotation() {
  if (state.heroIntervalId) clearInterval(state.heroIntervalId);
  state.heroIntervalId = setInterval(() => {
    let nextIdx = (state.currentHeroMovieIdx + 1) % movies.length;
    setHeroMovie(nextIdx);
  }, 8000);
}

function setHeroMovie(idx) {
  state.currentHeroMovieIdx = idx;
  const m = movies[idx];
  
  // Hero Background transition
  const heroBg = document.getElementById('heroBg');
  heroBg.style.backgroundImage = `url('${m.backdrop}')`;
  
  // Hero Content
  document.getElementById('heroTitle').innerHTML = `${m.title.split(":")[0]}<br><span>${m.title.split(":")[1] || ""}</span>`;
  document.getElementById('heroMeta').innerHTML = `
    <span class="star-rating">★ ${m.rating}</span>
    <span class="tag">${m.year}</span>
    <span class="tag">${m.duration}</span>
    <span class="tag">${m.genre.map(g => genreLabel(g)).join(' / ')}</span>
    <span class="tag">${m.quality}</span>
    <span class="tag age-tag ${ageCssClass(m.ageLimit)}">${m.ageLimit}</span>
  `;
  document.getElementById('heroDesc').textContent = m.desc;
  
  // Re-build Poster Stack
  // Stack displays prev, current, next movie poster
  const prevIdx = (idx - 1 + movies.length) % movies.length;
  const nextIdx = (idx + 1) % movies.length;
  
  const postersContainer = document.getElementById('heroPosters');
  postersContainer.innerHTML = `
    <div class="hp" onclick="selectHeroFromStack(${prevIdx})"><img src="${movies[prevIdx].poster}" alt=""></div>
    <div class="hp" onclick="selectHeroFromStack(${nextIdx})"><img src="${movies[nextIdx].poster}" alt=""></div>
    <div class="hp" onclick="selectHeroFromStack(${idx})"><img src="${movies[idx].poster}" alt=""></div>
  `;
}

function selectHeroFromStack(idx) {
  setHeroMovie(idx);
  startHeroRotation(); // Reset timer
}

// GENRE & AGE HELPERS
const genreMap = {
  action: 'Hành Động', scifi: 'Khoa Học', drama: 'Chính Kịch',
  horror: 'Kinh Dị', comedy: 'Hài', animation: 'Hoạt Hình'
};
function genreLabel(g) { return genreMap[g] || g; }
function ageCssClass(age) {
  if (!age) return 'p';
  const a = age.toUpperCase();
  if (a === 'P') return 'p';
  if (a === 'T13') return 't13';
  if (a === 'T16') return 't16';
  if (a === 'T18') return 't18';
  return 'p';
}

// MOVIE CARDS RENDERING
function renderMoviesList() {
  const nowPlayingRow = document.getElementById('nowPlaying');
  const comingSoonRow = document.getElementById('comingSoon');
  
  // Filter now playing movies based on search and selected genre
  const filteredNowPlaying = movies.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          m.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
    const matchesGenre = state.selectedGenre === 'all' || m.genre.includes(state.selectedGenre);
    return matchesSearch && matchesGenre;
  });

  // Filter coming soon movies based on search (genre filters don't apply as heavily here)
  const filteredComingSoon = comingSoon.filter(m => {
    return m.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
           m.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
  });

  // Render Now Playing
  if (filteredNowPlaying.length === 0) {
    nowPlayingRow.innerHTML = `<div class="mc-fallback">Không tìm thấy phim phù hợp.</div>`;
  } else {
    nowPlayingRow.innerHTML = filteredNowPlaying.map(m => `
      <div class="mc" onclick="openBooking(${m.id})">
        <div class="mc-poster">
          <img src="${m.poster}" alt="${m.title}" loading="lazy">
          <div class="mc-q">${m.quality}</div>
          <div class="mc-r">★ ${m.rating}</div>
          <div class="mc-age ${ageCssClass(m.ageLimit)}">${m.ageLimit}</div>
          <div class="mc-overlay">
            <div class="mc-play"><div class="mc-play-tri"></div></div>
          </div>
        </div>
        <div class="mc-info">
          <div class="mc-name">${m.title}</div>
          <div class="mc-year">${m.year} • ${m.genre.map(g => genreLabel(g)).join(', ')}</div>
        </div>
      </div>
    `).join('');
  }

  // Render Coming Soon
  if (filteredComingSoon.length === 0) {
    comingSoonRow.innerHTML = `<div class="mc-fallback">Không tìm thấy phim phù hợp.</div>`;
  } else {
    comingSoonRow.innerHTML = filteredComingSoon.map(m => `
      <div class="mc" onclick="alert('${m.title} sẽ được khởi chiếu vào năm ${m.year}. Vui lòng đăng ký nhận thông báo email để biết thêm chi tiết!')">
        <div class="mc-poster">
          <img src="${m.poster}" alt="${m.title}" loading="lazy">
          <div class="mc-q">${m.quality}</div>
          <div class="mc-r">Sắp chiếu</div>
          ${m.ageLimit ? `<div class="mc-age ${ageCssClass(m.ageLimit)}">${m.ageLimit}</div>` : ''}
          <div class="mc-overlay">
            <div class="mc-play" style="background:#fff;"><div class="mc-play-tri" style="border-left-color:#000;"></div></div>
          </div>
        </div>
        <div class="mc-info">
          <div class="mc-name">${m.title}</div>
          <div class="mc-year">${m.year} • ${m.genre.map(g => genreLabel(g)).join(', ')}</div>
        </div>
      </div>
    `).join('');
  }
}

// MOVIE GENRE FILTER BUTTONS
function filterGenre(btnElement, genreKey) {
  // Update UI active state
  document.querySelectorAll('#genreBar .genre-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  
  // Set state and render
  state.selectedGenre = genreKey;
  renderMoviesList();
}

function filterGenreNav(genreKey, navAnchor) {
  // Handle click on navigation links
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  navAnchor.classList.add('active');
  
  // Click matching genre button if exists
  const genreButtons = document.querySelectorAll('#genreBar .genre-btn');
  genreButtons.forEach(btn => {
    const clickAttr = btn.getAttribute('onclick');
    if (clickAttr && clickAttr.includes(`'${genreKey}'`)) {
      btn.click();
    }
  });

  // Scroll down to movies list smoothly
  document.getElementById('nowPlayingSection').scrollIntoView({ behavior: 'smooth' });
}

// SEARCH FUNCTIONALITY
function initSearchInput() {
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      document.getElementById('nowPlayingSection').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

function handleSearch(query) {
  state.searchQuery = query;
  renderMoviesList();
}

function showAllMovies() {
  state.searchQuery = "";
  state.selectedGenre = "all";
  document.getElementById('searchInput').value = "";
  document.querySelectorAll('#genreBar .genre-btn').forEach(btn => {
    if (btn.textContent.includes('Tất Cả')) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  renderMoviesList();
  document.getElementById('nowPlayingSection').scrollIntoView({ behavior: 'smooth' });
}

function showAllComingSoon() {
  document.getElementById('comingSoonSection').scrollIntoView({ behavior: 'smooth' });
}

function scrollToCinemas() {
  document.getElementById('cinemasSection').scrollIntoView({ behavior: 'smooth' });
}

function selectCinemaCard(cinemaName) {
  // Find a movie in lists and open booking immediately pre-selecting that cinema
  openBooking(0);
  setTimeout(() => {
    const showtimeHeaders = document.querySelectorAll('.st-cinema');
    showtimeHeaders.forEach(el => {
      if (el.textContent === cinemaName) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.style.color = 'var(--gold)';
        setTimeout(() => el.style.color = '', 1500);
      }
    });
  }, 400);
}

// HERO BUTTON ACTION CLICKS
function openBookingFromHero() {
  openBooking(state.currentHeroMovieIdx);
}

function openTrailerFromHero() {
  const m = movies[state.currentHeroMovieIdx];
  openTrailerModal(m.trailer);
}

// TRAILER PLAYER MODAL
function openTrailerModal(youtubeEmbedUrl) {
  const trailerModal = document.getElementById('trailerModal');
  const player = document.getElementById('trailerPlayer');
  player.src = youtubeEmbedUrl + "?autoplay=1";
  trailerModal.classList.add('on');
}

function closeTrailerModal() {
  const trailerModal = document.getElementById('trailerModal');
  const player = document.getElementById('trailerPlayer');
  player.src = ""; // Stop playing
  trailerModal.classList.remove('on');
}

// LOGIN / AUTH MODAL
function openLoginModal() {
  document.getElementById('loginModal').classList.add('on');
}

function closeLoginModal() {
  document.getElementById('loginModal').classList.remove('on');
}

function switchAuthTab(type) {
  const tabLogin = document.getElementById('tabLogin');
  const tabRegister = document.getElementById('tabRegister');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (type === 'login') {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    loginForm.classList.add('show');
    registerForm.classList.remove('show');
  } else {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    registerForm.classList.add('show');
    loginForm.classList.remove('show');
  }
}

function handleAuth(event, type) {
  event.preventDefault();
  
  if (type === 'login') {
    const emailOrPhone = document.getElementById('login-email').value.trim();
    
    // Check if input is valid email or valid phone number
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+84|0)\d{9,10}$/;
    
    if (!emailRegex.test(emailOrPhone) && !phoneRegex.test(emailOrPhone)) {
      alert("Vui lòng nhập Email hoặc Số điện thoại hợp lệ (Ví dụ: 0912345678).");
      return;
    }
    
    if (emailRegex.test(emailOrPhone)) {
      state.userName = emailOrPhone.split('@')[0];
    } else {
      // Mask middle numbers of phone number for privacy, e.g. 0912345678 -> 091***678
      state.userName = emailOrPhone.substring(0, 3) + "***" + emailOrPhone.substring(emailOrPhone.length - 3);
    }
    
    state.isLoggedIn = true;
    alert(`Đăng nhập thành công! Chào mừng trở lại, ${state.userName}.`);
  } else {
    const name = document.getElementById('reg-name').value.trim();
    const emailOrPhone = document.getElementById('reg-email').value.trim();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+84|0)\d{9,10}$/;
    
    if (!emailRegex.test(emailOrPhone) && !phoneRegex.test(emailOrPhone)) {
      alert("Vui lòng đăng ký bằng Email hoặc Số điện thoại hợp lệ.");
      return;
    }
    
    state.userName = name;
    state.isLoggedIn = true;
    alert(`Đăng ký tài khoản thành công! Chào mừng thành viên mới, ${name}.`);
  }
  
  // Update header UI login button
  const loginBtn = document.getElementById('navLoginBtn');
  loginBtn.textContent = `👋 ${state.userName}`;
  loginBtn.style.background = 'rgba(255,255,255,0.08)';
  loginBtn.style.color = 'var(--gold)';
  loginBtn.style.borderColor = 'var(--gold)';
  loginBtn.onclick = () => {
    if (confirm("Bạn có muốn đăng xuất?")) {
      state.isLoggedIn = false;
      state.userName = "";
      loginBtn.textContent = "Đăng Nhập";
      loginBtn.style.background = 'var(--gold)';
      loginBtn.style.color = '#000';
      loginBtn.onclick = openLoginModal;
    }
  };
  
  closeLoginModal();
}

// VIP MODAL SIGN UP
function openVipModal() {
  document.getElementById('vipModal').classList.add('on');
}

function closeVipModal() {
  document.getElementById('vipModal').classList.remove('on');
}

function handleVipSignUp(event) {
  event.preventDefault();
  const phone = document.getElementById('vip-phone').value;
  alert(`Cảm ơn bạn đã nâng cấp VIP! Hệ thống đã ghi nhận số điện thoại ${phone}. Kích hoạt đặc quyền giảm giá 30% vé xem phim.`);
  closeVipModal();
}

// BOOKING MODAL STATE MACHINE FLOWS
function goHome() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openBooking(movieId) {
  state.bookingMovie = movies.find(m => m.id === movieId);
  if (!state.bookingMovie) return;
  
  // Reset booking state variables
  state.bookingStep = 1;
  state.selectedDateIdx = 0;
  state.selectedCinemaName = "";
  state.selectedHallName = "";
  state.selectedTimeSlot = "";
  state.selectedSeats = [];
  
  // Populate movie details card inside step 1 modal
  const m = state.bookingMovie;
  document.getElementById('detailImg').src = m.poster;
  document.getElementById('detailTitle').textContent = m.title;
  document.getElementById('detailMeta').innerHTML = `
    <span class="tag" style="color:var(--gold); border-color:var(--gold);">★ ${m.rating}</span>
    <span class="tag">${m.year}</span>
    <span class="tag">${m.duration}</span>
    <span class="tag">${m.quality}</span>
    <span class="tag">${m.genre.map(g => genreLabel(g)).join(' / ')}</span>
    <span class="tag age-tag ${ageCssClass(m.ageLimit)}">${m.ageLimit}</span>
  `;
  document.getElementById('detailDesc').textContent = m.desc;
  document.getElementById('detailCast').innerHTML = `
    <div style="margin-bottom:6px">Thể loại: <span>${m.genre.map(g => genreLabel(g)).join(', ')}</span></div>
    <div style="margin-bottom:6px">Diễn viên: <span>${m.cast}</span></div>
    <div>Lứa tuổi: <span class="tag age-tag ${ageCssClass(m.ageLimit)}" style="display:inline-block;margin-left:4px">${m.ageLimit === 'P' ? 'P — Phổ biến' : m.ageLimit + '+'}</span></div>
  `;
  
  // Pre-fill user details in Step 3 form if they logged in
  if (state.isLoggedIn) {
    document.getElementById('inp-name').value = state.userName;
    document.getElementById('inp-email').value = state.userName.includes('.') ? `${state.userName}@domain.com` : 'user@gmail.com';
  } else {
    document.getElementById('inp-name').value = "";
    document.getElementById('inp-email').value = "";
  }
  document.getElementById('inp-phone').value = "";

  // Render Dates and times lists
  buildDates();
  buildShowtimes();
  
  // Step transition
  goStep(1);
  
  // Open modal backdrop
  document.getElementById('modalBg').classList.add('on');
  document.body.style.overflow = 'hidden'; // Stop background scrolling
}

function closeModal() {
  document.getElementById('modalBg').classList.remove('on');
  document.body.style.overflow = ''; // Resume background scrolling
  
  // Reset forms and selections
  document.getElementById('checkoutForm').reset();
}

function handleBgClick(event) {
  // Close if clicked exactly on background container
  if (event.target.id === 'modalBg') {
    closeModal();
  }
}

// STEP 1: POPULATE DATE ROW & SHOWTIMES
function buildDates() {
  const dateRow = document.getElementById('dateRow');
  const daysInVN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  
  let html = "";
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const nextDate = new Date(today);
    nextDate.setDate(today.getDate() + i);
    
    const dayName = i === 0 ? "Hôm Nay" : daysInVN[nextDate.getDay()];
    const dateNum = nextDate.getDate();
    const monthName = `Thg ${nextDate.getMonth() + 1}`;
    const activeClass = i === state.selectedDateIdx ? "active" : "";
    
    html += `
      <div class="st-date ${activeClass}" onclick="selectDate(${i})">
        <div class="st-day">${dayName}</div>
        <div class="st-num">${dateNum}</div>
        <div class="st-month">${monthName}</div>
      </div>
    `;
  }
  
  dateRow.innerHTML = html;
}

function selectDate(idx) {
  state.selectedDateIdx = idx;
  buildDates(); // Re-render date highlights
  buildShowtimes(); // Refresh times
  
  // Reset session times choices since date changed
  state.selectedCinemaName = "";
  state.selectedHallName = "";
  state.selectedTimeSlot = "";
  document.getElementById('btn1').disabled = true;
}

function buildShowtimes() {
  const grid = document.getElementById('showtimeGrid');
  const m = state.bookingMovie;
  
  let html = "";
  
  cinemas.forEach((cinema, cIdx) => {
    // Determine halls list for this cinema
    const hallName = cinema.halls[state.selectedDateIdx % cinema.halls.length];
    
    let timesHtml = "";
    showtimeSlots.forEach((time, tIdx) => {
      // Add a visual 'full session' mock layout for some items
      const isFull = (cIdx + tIdx + state.selectedDateIdx) % 7 === 0;
      
      const isSelected = state.selectedCinemaName === cinema.name && 
                         state.selectedHallName === hallName && 
                         state.selectedTimeSlot === time;
                         
      const activeClass = isSelected ? "sel" : "";
      
      if (isFull) {
        timesHtml += `<button class="st-time-btn full" disabled title="Đã hết vé">${time}</button>`;
      } else {
        timesHtml += `
          <button class="st-time-btn ${activeClass}" onclick="selectShowtime('${cinema.name}', '${hallName}', '${time}', this)">
            ${time}
          </button>
        `;
      }
    });
    
    html += `
      <div class="showtime-item">
        <div class="st-cinema">${cinema.name}</div>
        <div class="st-hall">${hallName} • Định dạng 2D Phụ Đề</div>
        <div class="st-times">
          ${timesHtml}
        </div>
      </div>
    `;
  });
  
  grid.innerHTML = html;
}

function selectShowtime(cinemaName, hallName, time, btnElement) {
  state.selectedCinemaName = cinemaName;
  state.selectedHallName = hallName;
  state.selectedTimeSlot = time;
  
  // Re-build highlights
  buildShowtimes();
  
  // Enable Next button to step 2 seat map
  document.getElementById('btn1').disabled = false;
}

// STEP 2: BUILD SEATS
function buildSeats() {
  const seatGrid = document.getElementById('seatGrid');
  const m = state.bookingMovie;
  
  // Get booked seats from database/state
  const bookedList = getBookedSeats(m.id, state.selectedDateIdx, state.selectedCinemaName, state.selectedHallName, state.selectedTimeSlot);
  
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "J"];
  const cols = 10;
  
  let html = "";
  
  rows.forEach((row, rIdx) => {
    let rowHtml = `<div class="row-label">${row}</div>`;
    
    // Rows D, E, F are VIP seats (pricing premium)
    const isVipRow = ["D", "E", "F", "G"].includes(row);
    
    for (let col = 1; col <= cols; col++) {
      const seatId = `${row}${col}`;
      const isBooked = bookedList.includes(seatId);
      const isSelected = state.selectedSeats.some(s => s.id === seatId);
      
      // Determine seat class
      let seatClass = "seat";
      if (isBooked) {
        seatClass += " booked";
      } else {
        seatClass += " avail";
        if (isVipRow) seatClass += " vip";
        if (isSelected) seatClass += " sel";
      }
      
      rowHtml += `
        <div class="${seatClass}" 
             data-id="${seatId}" 
             data-row="${row}" 
             data-col="${col}"
             data-vip="${isVipRow}"
             onclick="${isBooked ? '' : `toggleSeat('${seatId}', '${row}', ${col}, ${isVipRow})`}">
        </div>
      `;
      
      // Add visual gap in middle (corridor aisle layout)
      if (col === 2 || col === 8) {
        rowHtml += `<div class="seat-gap"></div>`;
      }
    }
    
    rowHtml += `<div class="row-label">${row}</div>`;
    html += `<div class="seat-row">${rowHtml}</div>`;
  });
  
  seatGrid.innerHTML = html;
  updateSeatsInfoPanel();
}

function toggleSeat(seatId, row, col, isVip) {
  const seatIndex = state.selectedSeats.findIndex(s => s.id === seatId);
  const m = state.bookingMovie;
  const price = isVip ? m.price.vip : m.price.normal;
  
  if (seatIndex > -1) {
    // Remove if already selected
    state.selectedSeats.splice(seatIndex, 1);
  } else {
    // Add new selected seat
    state.selectedSeats.push({
      id: seatId,
      row: row,
      col: col,
      isVip: isVip,
      price: price
    });
  }
  
  // Re-build seats grid highlights
  buildSeats();
  
  // Enable step 2 navigation next button if at least one seat is chosen
  document.getElementById('btn2').disabled = state.selectedSeats.length === 0;
}

function updateSeatsInfoPanel() {
  const seatsDisplay = document.getElementById('selSeatsDisplay');
  const totalDisplay = document.getElementById('selTotal');
  
  if (state.selectedSeats.length === 0) {
    seatsDisplay.textContent = "Chưa chọn";
    totalDisplay.textContent = "0đ";
  } else {
    const list = state.selectedSeats.map(s => s.id).join(", ");
    const total = state.selectedSeats.reduce((sum, s) => sum + s.price, 0);
    seatsDisplay.textContent = list;
    totalDisplay.textContent = fmt(total);
  }
}

// STEP 3: CHECKOUT POPULATE SUMMARY AND COMBOS
function selectCombo(comboIndex, name, price) {
  // Update state
  state.comboIdx = comboIndex;
  state.comboName = name;
  state.comboPrice = price;
  
  // Update visual CSS highlights
  for (let i = 0; i <= 3; i++) {
    const el = document.getElementById(`combo${i}`);
    if (el) {
      if (i === comboIndex) el.classList.add('active');
      else el.classList.remove('active');
    }
  }
  
  // Re-calculate checkout summaries
  updateCheckoutSummary();
}

function selectPaymentMethod(element, name) {
  // Update state
  state.paymentMethod = name;
  
  // Update active CSS buttons
  const payButtons = document.querySelectorAll('#payMethodsContainer .pay-btn');
  payButtons.forEach(btn => btn.classList.remove('active'));
  element.classList.add('active');
}

function populateCheckout() {
  const m = state.bookingMovie;
  
  // Populating Summary Info Panel
  document.getElementById('osPosterImg').src = m.poster;
  document.getElementById('osTitleText').textContent = m.title;
  
  const formattedDate = getFormattedDateText(state.selectedDateIdx);
  document.getElementById('osMetaText').innerHTML = `
    ★ ${m.rating} • ${m.duration}<br>
    Định dạng: 2D Phụ Đề
  `;
  
  document.getElementById('osCinemaName').textContent = state.selectedCinemaName;
  document.getElementById('osHallName').textContent = state.selectedHallName;
  document.getElementById('osSessionTime').textContent = `${formattedDate} lúc ${state.selectedTimeSlot}`;
  
  updateCheckoutSummary();
}

function getFormattedDateText(dateIndex) {
  const today = new Date();
  const nextDate = new Date(today);
  nextDate.setDate(today.getDate() + dateIndex);
  
  const days = ["Chủ Nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  const dName = days[nextDate.getDay()];
  const dateStr = `${dName}, ${nextDate.getDate()}/${nextDate.getMonth() + 1}`;
  return dateStr;
}

function updateCheckoutSummary() {
  const ticketTotal = state.selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const comboTotal = state.comboPrice;
  const serviceFee = Math.round((ticketTotal + comboTotal) * 0.05); // 5% fee
  const grandTotal = ticketTotal + comboTotal + serviceFee;
  
  const seatsNames = state.selectedSeats.map(s => s.id).join(", ");
  
  document.getElementById('osSeats').textContent = seatsNames;
  document.getElementById('osTicketPrice').textContent = fmt(ticketTotal);
  document.getElementById('osCombo').textContent = `+${fmt(comboTotal)}`;
  document.getElementById('osFee').textContent = fmt(serviceFee);
  document.getElementById('osGrand').textContent = fmt(grandTotal);
}

// STEP 3: SUBMIT CHECKOUT FORM AND PAYMENT
function submitPayment() {
  // Validate Checkout forms
  const name = document.getElementById('inp-name').value.trim();
  const phone = document.getElementById('inp-phone').value.trim();
  const email = document.getElementById('inp-email').value.trim();
  
  if (!name || !phone || !email) {
    alert("Vui lòng điền đầy đủ các thông tin liên hệ bắt buộc (*).");
    return;
  }
  
  // Phone regex check
  const phoneRegex = /^(\+84|0)\d{9,10}$/;
  if (!phoneRegex.test(phone)) {
    alert("Số điện thoại không đúng định dạng Việt Nam (e.g. 0912345678).");
    return;
  }
  
  // Email regex check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ.");
    return;
  }
  
  // Process tickets booked in local db
  const m = state.bookingMovie;
  const key = `${m.id}-${state.selectedDateIdx}-${state.selectedCinemaName}-${state.selectedHallName}-${state.selectedTimeSlot}`;
  if (!bookedSeatsDB[key]) {
    bookedSeatsDB[key] = [];
  }
  state.selectedSeats.forEach(s => {
    bookedSeatsDB[key].push(s.id);
  });
  
  // Proceed to Step 4 Confirmation Ticket
  renderSuccessTicketCard();
  goStep(4);
}

// STEP 4: RENDER CONFIRMATION TICKET & BARCODE
function renderSuccessTicketCard() {
  const m = state.bookingMovie;
  const dateStr = getFormattedDateText(state.selectedDateIdx);
  const seatsStr = state.selectedSeats.map(s => s.id).join(", ");
  
  // Generate random unique ticket ID
  const randomId = `PH-${Math.floor(100000 + Math.random() * 900000)}-VN`;
  
  // Set text contents
  document.getElementById('tkMovie').textContent = m.title;
  document.getElementById('tkSub').textContent = `Định dạng: 2D Phụ Đề • Phí đã thanh toán qua ${state.paymentMethod}`;
  document.getElementById('tkCinema').textContent = state.selectedCinemaName;
  document.getElementById('tkHall').textContent = state.selectedHallName;
  document.getElementById('tkDate').textContent = dateStr;
  document.getElementById('tkTime').textContent = state.selectedTimeSlot;
  document.getElementById('tkSeats').textContent = seatsStr;
  document.getElementById('tkId').textContent = randomId;
  
  // Draw barcode on Canvas
  setTimeout(() => {
    drawBarcode(randomId);
  }, 100);
}

function drawBarcode(codeText) {
  const canvas = document.getElementById('barcodeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // Clear canvas
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw barcode lines
  ctx.fillStyle = '#000000';
  let startX = 15;
  const barcodeWidth = canvas.width - 30;
  
  // Simple pseudo-random but repeatable barcode generator based on code string
  let index = 0;
  while (startX < canvas.width - 15) {
    // Generate widths of lines (1 to 4 pixels)
    const charCode = codeText.charCodeAt(index % codeText.length);
    const lineW = (charCode + index) % 4 + 1;
    const spaceW = (charCode * index) % 3 + 2;
    
    // Draw black bar
    ctx.fillRect(startX, 10, lineW, canvas.height - 20);
    startX += lineW + spaceW;
    index++;
  }
}

// STEP CONTROLLER STEP TRANSITIONS
function goStep(stepNum) {
  state.bookingStep = stepNum;
  
  // Update step buttons highlighted style
  for (let i = 1; i <= 4; i++) {
    const stepEl = document.getElementById(`stp${i}`);
    const panelEl = document.getElementById(`panel${i}`);
    
    if (stepEl) {
      stepEl.classList.remove('active', 'done');
      if (i < stepNum) {
        stepEl.classList.add('done');
      } else if (i === stepNum) {
        stepEl.classList.add('active');
      }
    }
    
    if (panelEl) {
      if (i === stepNum) {
        panelEl.classList.add('show');
      } else {
        panelEl.classList.remove('show');
      }
    }
  }
  
  // Additional step setup triggers
  if (stepNum === 2) {
    buildSeats();
  } else if (stepNum === 3) {
    populateCheckout();
  }
}

// PREMIUM EXCEL: DOWNLOAD TICKET stub AS PNG IMAGE
function downloadTicketImage() {
  const m = state.bookingMovie;
  if (!m) return;
  
  const dateStr = getFormattedDateText(state.selectedDateIdx);
  const seatsStr = state.selectedSeats.map(s => s.id).join(", ");
  const ticketId = document.getElementById('tkId').textContent;
  
  // Create an offscreen canvas to paint the ticket on
  const canvas = document.createElement('canvas');
  canvas.width = 450;
  canvas.height = 700;
  const ctx = canvas.getContext('2d');
  
  // Draw Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bgGrad.addColorStop(0, '#13141f');
  bgGrad.addColorStop(1, '#06070a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw ticket borders
  ctx.strokeStyle = '#f5c518';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
  
  // Top Ticket Header (Gold gradient strip)
  const headerGrad = ctx.createLinearGradient(10, 10, canvas.width - 10, 10);
  headerGrad.addColorStop(0, '#1f1803');
  headerGrad.addColorStop(0.5, '#3a2e05');
  headerGrad.addColorStop(1, '#1f1803');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(12, 12, canvas.width - 24, 180);
  
  // Draw Logo text
  ctx.font = '700 24px Bebas Neue, sans-serif';
  ctx.fillStyle = '#f5c518';
  ctx.textAlign = 'center';
  ctx.fillText('PHIMHAY TICKET', canvas.width / 2, 50);
  
  // Draw Movie Title
  ctx.font = '700 32px Bebas Neue, sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  
  // Wrap movie title if it is too long
  const title = m.title.toUpperCase();
  if (title.length > 20) {
    ctx.fillText(title.substring(0, 18) + '...', canvas.width / 2, 100);
  } else {
    ctx.fillText(title, canvas.width / 2, 100);
  }
  
  // Draw Movie Quality/Sub tags
  ctx.font = '500 13px DM Sans, sans-serif';
  ctx.fillStyle = '#9ca3af';
  ctx.fillText(`2D Phụ Đề • ${m.duration} • ${m.quality}`, canvas.width / 2, 135);
  
  ctx.fillText(`Thanh toán qua ${state.paymentMethod}`, canvas.width / 2, 155);
  
  // Tear dotted line separating top and bottom
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(25, 210);
  ctx.lineTo(canvas.width - 25, 210);
  ctx.stroke();
  ctx.setLineDash([]); // Reset line dash
  
  // Bottom ticket details
  ctx.textAlign = 'left';
  
  // Info Columns configuration
  const startY = 260;
  const rowH = 65;
  
  const drawInfoCol = (lbl, val, x, y) => {
    ctx.font = '700 10px DM Sans, sans-serif';
    ctx.fillStyle = '#9ca3af';
    ctx.fillText(lbl.toUpperCase(), x, y);
    ctx.font = '700 14px DM Sans, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(val, x, y + 22);
  };
  
  drawInfoCol('Rạp Chiếu', state.selectedCinemaName, 40, startY);
  drawInfoCol('Phòng Chiếu', state.selectedHallName, 250, startY);
  
  drawInfoCol('Ngày Chiếu', dateStr, 40, startY + rowH);
  drawInfoCol('Suất Chiếu', state.selectedTimeSlot, 250, startY + rowH);
  
  // Draw Selected Seats Box
  ctx.fillStyle = 'rgba(245, 197, 24, 0.05)';
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.2)';
  ctx.lineWidth = 1;
  ctx.fillRect(40, startY + rowH * 2, canvas.width - 80, 70);
  ctx.strokeRect(40, startY + rowH * 2, canvas.width - 80, 70);
  
  ctx.font = '700 10px DM Sans, sans-serif';
  ctx.fillStyle = '#9ca3af';
  ctx.fillText('GHẾ ĐÃ CHỌN', 55, startY + rowH * 2 + 25);
  ctx.font = '700 20px DM Sans, sans-serif';
  ctx.fillStyle = '#f5c518';
  ctx.fillText(seatsStr, 55, startY + rowH * 2 + 52);
  
  // Draw Barcode on PNG Canvas
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(75, 490, 300, 70);
  
  ctx.fillStyle = '#000000';
  let bX = 90;
  let idx = 0;
  while (bX < 360) {
    const charCode = ticketId.charCodeAt(idx % ticketId.length);
    const lineW = (charCode + idx) % 4 + 1;
    const spaceW = (charCode * idx) % 3 + 2;
    ctx.fillRect(bX, 500, lineW, 50);
    bX += lineW + spaceW;
    idx++;
  }
  
  // Draw Ticket ID text below barcode
  ctx.font = '700 11px DM Sans, sans-serif';
  ctx.fillStyle = '#9ca3af';
  ctx.textAlign = 'center';
  ctx.fillText(ticketId, canvas.width / 2, 595);
  
  // Draw Footer website note
  ctx.font = '500 10px DM Sans, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillText('www.phimhay.vn — Xuất trình vé tại quầy soát vé để vào phòng chiếu', canvas.width / 2, 650);
  
  // Download action trigger
  const link = document.createElement('a');
  link.download = `PhimHay_Ticket_${ticketId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
