const movies = [
 {id:1,title:"RRR",genre:"Action",language:"Telugu",duration:"3h 07m",rating:"7.8",price:220,tag:"TELUGU BLOCKBUSTER",image:"https://res.cloudinary.com/jerrick/image/upload/v1679121844/64155db45b914d001d9244bd.jpg",times:["10:30 AM","2:15 PM","6:45 PM","9:30 PM"]},
 {id:2,title:"Kalki 2898 AD",genre:"Sci-Fi",language:"Telugu",duration:"3h 00m",rating:"7.0",price:230,tag:"SCI-FI SPECTACLE",image:"https://m.media-amazon.com/images/M/MV5BMTM3ZGUwYTEtZTI5NS00ZmMyLTk2YmQtMWU4YjlhZTI3NjRjXkEyXkFqcGc%40._V1_.jpg",times:["11:00 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:3,title:"Baahubali 2: The Conclusion",genre:"Action",language:"Telugu",duration:"2h 47m",rating:"8.2",price:210,tag:"EPIC ADVENTURE",image:"https://m.media-amazon.com/images/M/MV5BNDA4MWM5MWEtMjFlNy00YjI5LTk2OGMtYTFlZmRkM2NhN2E0XkEyXkFqcGc%40._V1_.jpg",times:["10:00 AM","3:00 PM","7:00 PM","9:45 PM"]},
 {id:4,title:"Jersey",genre:"Drama",language:"Telugu",duration:"2h 37m",rating:"8.5",price:180,tag:"HEARTFELT FAVOURITE",image:"https://static.moviecrow.com/gallery/20180618/141565-jersey.jpg",times:["9:45 AM","12:30 PM","4:15 PM","8:15 PM"]},
 {id:6,title:"Interstellar",genre:"Sci-Fi",language:"English",duration:"2h 49m",rating:"8.7",price:250,tag:"COSMIC CLASSIC",image:"https://cdn.mos.cms.futurecdn.net/xFQ8L37EP3ARaoFg8cQYCD.jpg",times:["11:15 AM","2:45 PM","6:30 PM","10:00 PM"]},
 {id:8,title:"Eega",genre:"Fantasy",language:"Telugu",duration:"2h 14m",rating:"7.7",price:160,tag:"TELUGU CULT CLASSIC",image:"https://media.senscritique.com/media/000023029389/0/eega.png",times:["10:45 AM","1:30 PM","4:45 PM","7:45 PM"]},
 {id:9,title:"Avengers: Doomsday",genre:"Sci-Fi",language:"English",duration:"TBA",rating:"UPCOMING",price:280,tag:"MARVEL EVENT · UPCOMING",image:"https://lumiere-a.akamaihd.net/v1/images/g_movies_avengersdoomsday_final_poster_53e86aac.jpeg",times:["10:30 AM","1:45 PM","5:15 PM","9:00 PM"]},
 {id:10,title:"Avengers: Endgame",genre:"Action",language:"English",duration:"3h 01m",rating:"8.4",price:260,tag:"MARVEL · INFINITY SAGA",image:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",times:["10:00 AM","2:00 PM","6:00 PM","9:30 PM"]},
 {id:11,title:"Avengers: Infinity War",genre:"Action",language:"English",duration:"2h 29m",rating:"8.4",price:250,tag:"MARVEL · INFINITY SAGA",image:"https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",times:["10:15 AM","1:30 PM","5:00 PM","8:45 PM"]},
 {id:12,title:"Spider-Man: No Way Home",genre:"Action",language:"English",duration:"2h 28m",rating:"8.2",price:240,tag:"MARVEL · SPIDER-MAN",image:"https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",times:["10:45 AM","2:15 PM","6:15 PM","9:45 PM"]},
 {id:13,title:"Black Panther",genre:"Action",language:"English",duration:"2h 14m",rating:"7.3",price:220,tag:"MARVEL · WAKANDA",image:"https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",times:["9:45 AM","12:45 PM","4:30 PM","8:15 PM"]},
 {id:14,title:"Doctor Strange in the Multiverse of Madness",genre:"Sci-Fi",language:"English",duration:"2h 06m",rating:"6.9",price:230,tag:"MARVEL · MULTIVERSE",image:"https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:15,title:"Guardians of the Galaxy Vol. 3",genre:"Adventure",language:"English",duration:"2h 30m",rating:"7.9",price:230,tag:"MARVEL · COSMIC",image:"https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",times:["10:00 AM","1:15 PM","5:00 PM","8:45 PM"]},
 {id:16,title:"Dune: Part Three",genre:"Sci-Fi",language:"English",duration:"TBA",rating:"UPCOMING",price:280,tag:"HIGHLY ANTICIPATED · 2026",image:"https://www.impawards.com/2026/posters/dune_part_three.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:17,title:"RAAKA",genre:"Action",language:"Telugu",duration:"TBA",rating:"UPCOMING",price:250,tag:"TELUGU PAN-INDIA · TBA",image:"https://akm-img-a-in.tosshub.com/indiatoday/styles/medium_crop_simple/public/2026-04/raaka_first_poster_1.jpeg?size=750%3A%2A",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:20,title:"Spider-Man: Brand New Day",genre:"Action",language:"English",duration:"TBA",rating:"UPCOMING",price:250,tag:"MARVEL · UPCOMING",image:"https://www.sony.com/en/SonyInfo/blog/2026/05/19/ob9u6700000005j5-img/img03.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:21,title:"Dune",genre:"Sci-Fi",language:"English",duration:"2h 35m",rating:"8.0",price:220,tag:"SPECIAL RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:22,title:"Dune: Part Two",genre:"Sci-Fi",language:"English",duration:"2h 46m",rating:"8.5",price:240,tag:"SPECIAL RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohIZhEXamAAo1prCR.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:25,title:"Godzilla x Kong: Supernova",genre:"Action",language:"English",duration:"TBA",rating:"UPCOMING",price:260,tag:"MONSTERVERSE · 2027",image:"https://www.cineplex.com.au/MovieImages/GXKNOVA_VERT_TT_2764x4096_DOM.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:26,title:"Star Wars: Starfighter",genre:"Sci-Fi",language:"English",duration:"TBA",rating:"UPCOMING",price:260,tag:"STAR WARS · 2027",image:"https://hips.hearstapps.com/hmg-prod/images/star-wars-starfighter-poster-pelicula-6894654c5edcd.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:27,title:"Shrek 5",genre:"Animation",language:"English",duration:"TBA",rating:"UPCOMING",price:220,tag:"ANIMATION · 2027",image:"https://img.youtube.com/vi/KHgmH_M8TkE/maxresdefault.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:30,title:"The Lord of the Rings: The Hunt for Gollum",genre:"Adventure",language:"English",duration:"TBA",rating:"UPCOMING",price:260,tag:"MIDDLE-EARTH · 2027",image:"https://cdn.district.in/movies-assets/images/cinema/The-Lord-of-the-Rings_Poster-f6913b50-389d-11f1-840e-63804c65ce25.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:32,title:"Sonic the Hedgehog 4",genre:"Action",language:"English",duration:"TBA",rating:"UPCOMING",price:230,tag:"FAMILY ADVENTURE · 2027",image:"https://image.tmdb.org/t/p/original/vAQO6QBus6M5TSD0uf8XqSrmDx4.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:36,title:"Ice Age: Boiling Point",genre:"Animation",language:"English",duration:"TBA",rating:"UPCOMING",price:220,tag:"ANIMATION · 2027",image:"https://mediaaws-live.almasryalyoum.com/almasryalyoum/uploads/images/2026/06/07/1826384.webp",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:37,title:"Inception",genre:"Sci-Fi",language:"English",duration:"2h 28m",rating:"8.8",price:220,tag:"IMAX CLASSIC RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:38,title:"The Dark Knight",genre:"Action",language:"English",duration:"2h 32m",rating:"9.0",price:220,tag:"SPECIAL RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:39,title:"Avatar: The Way of Water",genre:"Sci-Fi",language:"English",duration:"3h 12m",rating:"7.5",price:240,tag:"3D SPECIAL RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:40,title:"Pokiri",genre:"Action",language:"Telugu",duration:"2h 44m",rating:"8.0",price:180,tag:"TELUGU CULT CLASSIC · RE-RELEASE",image:"https://img.airtel.tv/unsafe/fit-in/1600x0/filters%3Aformat%28webp%29/https%3A/xstreamcp-assets-msp.streamready.in/assets/HOTSTAR_DTH/MOVIE/690de7f7365a9d4e7af83903/images/LANDSCAPE_169/1000064125-h?o=production",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:41,title:"Magadheera",genre:"Fantasy",language:"Telugu",duration:"2h 44m",rating:"7.7",price:190,tag:"TELUGU EPIC · RE-RELEASE",image:"https://cdn.district.in/movies-assets/images/cinema/Magadheera---608x800-0c3f14b0-e6af-11ee-a298-9bd2418f9c8c.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:42,title:"Varanasi",genre:"Adventure",language:"Telugu",duration:"TBA",rating:"UPCOMING",price:260,tag:"SS RAJAMOULI · 2027",image:"https://pbs.twimg.com/media/G50-3tzW4AA7QNw?format=jpg&name=large",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:43,title:"Spirit",genre:"Action",language:"Telugu",duration:"TBA",rating:"UPCOMING",price:250,tag:"PRABHAS · UPCOMING",image:"https://www.hindustantimes.com/ht-img/img/2026/01/01/original/Spirit_first_look_1767230193436_1767230193658.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:44,title:"NTRNeel",genre:"Action",language:"Telugu",duration:"TBA",rating:"UPCOMING",price:250,tag:"NTR × PRASHANTH NEEL",image:"https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2025/05/fileimage-2025-05-17t161325-1747478611.jpg",times:["10:30 AM","1:45 PM","5:30 PM","9:00 PM"]},
 {id:45,title:"Okkadu",genre:"Action",language:"Telugu",duration:"2h 50m",rating:"8.0",price:180,tag:"TELUGU CLASSIC · RE-RELEASE",image:"https://image.tmdb.org/t/p/w500/sSMcqVlXqLxEtj103k9QBOI0KIu.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:46,title:"Nuvvu Naaku Nachav",genre:"Comedy",language:"Telugu",duration:"2h 50m",rating:"8.4",price:180,tag:"TELUGU CLASSIC · RE-RELEASE",image:"https://m.media-amazon.com/images/M/MV5BYTgzN2NlN2YtNjM3My00YTgyLTg3MTYtZmY0NDY1Mjc4YmI3XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:47,title:"Premante Idera",genre:"Romance",language:"Telugu",duration:"2h 28m",rating:"7.2",price:170,tag:"TELUGU CLASSIC · RE-RELEASE",image:"https://cdn.district.in/movies-assets/images/cinema/_Horizontal_Poster2%20%2816%29-23dded20-d434-11f0-a1bf-c1b2433ada57.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:48,title:"Desamuduru",genre:"Action",language:"Telugu",duration:"2h 35m",rating:"7.1",price:180,tag:"TELUGU CLASSIC · RE-RELEASE",image:"https://alluarjunedits.wordpress.com/wp-content/uploads/2018/03/desamuduru.jpg?w=640",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:49,title:"Arya 2",genre:"Romance",language:"Telugu",duration:"2h 42m",rating:"7.4",price:180,tag:"TELUGU CULT CLASSIC",image:"https://m.media-amazon.com/images/M/MV5BYTNlYjFiYWQtYjhiMi00ZjdkLWE5MGYtYjE0MWY2OWI2NDZhXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:50,title:"Jalsa",genre:"Action",language:"Telugu",duration:"2h 41m",rating:"7.2",price:180,tag:"TELUGU CULT CLASSIC",image:"https://images.moviebuff.com/2e0405cd-7145-440f-ae98-ddf5fd6a5bf1?w=1000",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:51,title:"Aditya 369",genre:"Sci-Fi",language:"Telugu",duration:"2h 20m",rating:"8.0",price:170,tag:"TELUGU SCI-FI CLASSIC",image:"https://image.tmdb.org/t/p/original/a28OS8YanJ5O0himIUTlvnrlyLg.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:52,title:"Seethamma Vakitlo Sirimalle Chettu",genre:"Drama",language:"Telugu",duration:"2h 39m",rating:"7.5",price:180,tag:"TELUGU FAMILY CLASSIC",image:"https://www.cinejosh.com/gallereys/movies/normal/svsc_new_wallpapers_1612121010/svsc_new_wallpapers_1612121010_009.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:53,title:"Sye",genre:"Drama",language:"Telugu",duration:"2h 43m",rating:"7.4",price:170,tag:"TELUGU CULT CLASSIC",image:"https://m.media-amazon.com/images/M/MV5BMTc5MTcwNTAtOGYzZC00M2NjLWJlNWEtZDAwMWNkODZhMjVhXkEyXkFqcGc%40._V1_.jpg",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:55,title:"Salaar: Part 1 – Ceasefire",genre:"Action",language:"Telugu",duration:"2h 56m",rating:"7.0",price:220,tag:"PRABHAS BLOCKBUSTER · TELUGU",image:"https://images.moviebuff.com/80b59b90-50e9-4c6d-8bdf-d94cba7661f3?w=1000",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:56,title:"Upendra (Telugu)",genre:"Thriller",language:"Telugu",duration:"2h 18m",rating:"7.0",price:180,tag:"TELUGU RE-RELEASE · CULT CLASSIC",image:"https://images.moviebuff.com/4fbfbab8-08b1-46a6-aa9c-4d4e497fa627?w=1000",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:57,title:"Devara: Part 1",genre:"Action",language:"Telugu",duration:"2h 51m",rating:"6.0",price:220,tag:"NTR BLOCKBUSTER",image:"https://images.moviebuff.com/d21c8876-c4a3-4aa0-9d18-5f4ca26af22f?w=1000",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]},
 {id:58,title:"Pushpa: The Rule – Part 2",genre:"Action",language:"Telugu",duration:"3h 20m",rating:"7.0",price:240,tag:"ALLU ARJUN BLOCKBUSTER",image:"https://images.moviebuff.com/930f2c46-8a79-4b17-9e0a-3e4c0a212f85?w=1000",times:["10:30 AM","2:00 PM","6:00 PM","9:15 PM"]}

];
// Upcoming titles stay in the catalogue only when a movie-specific poster URL is supplied.
// If an image fails to load, safeImage removes that movie card instead of showing placeholder art.
function upcomingPoster(title,genre="UPCOMING",theme="cosmic"){
 const palettes={dune:["#d99a43","#42251b"],raaka:["#d73c25","#160b0a"],spider:["#e33d4e","#11172d"],spiderverse:["#f04e9b","#171044"],secretwars:["#b43dff","#10102c"],kaiju:["#55b8c7","#081d2c"],starfighter:["#4d9cff","#080e2c"],shrek:["#8acb45","#17331c"],batman:["#77839c","#080d18"],frozen:["#8be8ff","#172b58"],gollum:["#a7a06a","#171b12"],zelda:["#d8bd63","#173d32"],sonic:["#36a8ff","#102c62"],dragon:["#d98d42","#18243b"],superman:["#e24b45","#102b58"],quietplace:["#b8a78a","#171716"],iceage:["#7dd7f4","#173d59"],varanasi:["#d9a34b","#2a1a2e"],spirit:["#b9342b","#170b0b"],ntrneel:["#d18a3c","#160d0a"]};
 const c=palettes[theme]||["#b64cff","#10102c"], clean=String(title).replace(/[&<>"]/g,"").slice(0,48);
 const art={
  dune:'<path d="M0 620 Q150 480 300 610 T600 580 V900 H0Z" fill="#c78a43" opacity=".7"/><circle cx="430" cy="300" r="115" fill="#f7d28b" opacity=".72"/><path d="M0 690 210 500 340 660 470 460 600 680V900H0Z" fill="#6f422c" opacity=".7"/>',
  raaka:'<path d="M300 130 365 390 300 345 235 390Z" fill="#f4a34c"/><path d="M110 700 300 340 490 700Z" fill="#9d2b20"/><circle cx="300" cy="370" r="160" fill="none" stroke="#ffb06b" stroke-width="5" opacity=".55"/>',
  spider:'<path d="M300 120V700M80 300H520M120 150 480 650M480 150 120 650" stroke="#f7f2ff" stroke-width="3" opacity=".45"/><circle cx="300" cy="390" r="190" fill="none" stroke="#f24d5c" stroke-width="5"/>',
  spiderverse:'<path d="M80 700 280 130 420 760 540 280" fill="none" stroke="#ff7bc3" stroke-width="28" opacity=".65"/><circle cx="300" cy="390" r="170" fill="none" stroke="#69eaff" stroke-width="4" stroke-dasharray="12 12"/>',
  secretwars:'<circle cx="300" cy="400" r="190" fill="none" stroke="#e3c4ff" stroke-width="5"/><path d="M300 150 360 330 520 400 360 470 300 650 240 470 80 400 240 330Z" fill="#7e43d9" opacity=".65"/><path d="M120 160 480 650M480 160 120 650" stroke="#f5d9ff" stroke-width="3" opacity=".5"/>',
  kaiju:'<path d="M150 700 170 390 230 280 260 400 300 220 345 400 390 290 440 420 470 700Z" fill="#07131f"/><circle cx="300" cy="320" r="210" fill="none" stroke="#8df2ff" stroke-width="5" opacity=".5"/>',
  starfighter:'<path d="M300 170 350 390 520 500 340 470 300 700 260 470 80 500 250 390Z" fill="#dcecff"/><circle cx="300" cy="400" r="220" fill="none" stroke="#77c9ff" stroke-width="4"/>',
  shrek:'<circle cx="300" cy="390" r="180" fill="#a3d65a" opacity=".35"/><path d="M150 650 Q300 480 450 650" fill="none" stroke="#d9ff9a" stroke-width="18"/><circle cx="205" cy="280" r="50" fill="#9edc55"/><circle cx="395" cy="280" r="50" fill="#9edc55"/>',
  batman:'<path d="M80 360 190 300 240 360 300 300 360 360 410 300 520 360 470 490 300 430 130 490Z" fill="#c5d1e4" opacity=".8"/><circle cx="300" cy="390" r="220" fill="none" stroke="#d4dfef" stroke-width="3" opacity=".4"/>',
  frozen:'<path d="M300 120V700M100 250 500 550M500 250 100 550M170 150 430 650M430 150 170 650" stroke="#d8f8ff" stroke-width="12" opacity=".75"/><circle cx="300" cy="390" r="180" fill="none" stroke="#a7eeff" stroke-width="4"/>',
  gollum:'<path d="M300 190 Q160 300 230 560 Q300 650 370 560 Q440 300 300 190Z" fill="#9a9b6a" opacity=".55"/><circle cx="245" cy="380" r="16" fill="#e8df9a"/><circle cx="355" cy="380" r="16" fill="#e8df9a"/>',
  zelda:'<path d="M300 130 355 340 520 400 355 460 300 680 245 460 80 400 245 340Z" fill="#d8c26e" opacity=".75"/><circle cx="300" cy="400" r="200" fill="none" stroke="#b6edb0" stroke-width="5"/>',
  sonic:'<circle cx="300" cy="400" r="180" fill="none" stroke="#9bd9ff" stroke-width="22"/><path d="M140 520 290 220 340 430 470 300 360 650 300 500Z" fill="#d9f4ff" opacity=".7"/>',
  dragon:'<path d="M120 580 Q210 220 420 280 Q520 340 420 430 Q330 350 250 520Z" fill="#d98d42" opacity=".75"/><path d="M250 520 100 700 300 650 430 720 360 530" fill="#eab46b" opacity=".55"/>',
  superman:'<path d="M300 220 500 300 450 540 300 670 150 540 100 300Z" fill="#d83c40" opacity=".8"/><path d="M300 270 430 330 400 500 300 590 200 500 170 330Z" fill="#e5c64e"/>',
  quietplace:'<path d="M120 720V260L300 140 480 260V720" fill="none" stroke="#c8c0ae" stroke-width="12" opacity=".55"/><circle cx="300" cy="420" r="140" fill="none" stroke="#e7dfd0" stroke-width="3" opacity=".5"/>',
  iceage:'<path d="M0 600 130 360 240 570 360 300 600 620V900H0Z" fill="#c3f3ff" opacity=".6"/><circle cx="450" cy="230" r="90" fill="#e6fbff" opacity=".7"/>',
  varanasi:'<path d="M0 620 Q100 570 200 620 T400 620 T600 620V900H0Z" fill="#d28b45" opacity=".6"/><path d="M120 620V380H190V620M260 620V300H330V620M400 620V410H470V620" fill="#f2c77a" opacity=".7"/>',
  spirit:'<path d="M120 700 220 320 300 210 380 320 480 700Z" fill="#9e3428" opacity=".75"/><circle cx="300" cy="390" r="190" fill="none" stroke="#ef9870" stroke-width="4"/>',
  ntrneel:'<path d="M300 160 430 360 380 700 220 700 170 360Z" fill="#b87539" opacity=".7"/><path d="M110 620 300 360 490 620" fill="none" stroke="#f0bb70" stroke-width="12"/>'
 };
 const artMarkup=art[theme]||'<circle cx="300" cy="400" r="180" fill="none" stroke="#fff" stroke-width="4"/>';
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><radialGradient id="glow"><stop stop-color="${c[0]}" stop-opacity=".65"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient></defs><rect width="600" height="900" fill="url(#bg)"/><circle cx="300" cy="390" r="310" fill="url(#glow)"/>${artMarkup}<rect y="620" width="600" height="280" fill="#070914" opacity=".72"/><text x="300" y="90" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="22" letter-spacing="8">MOVIE MAGIC</text><text x="300" y="690" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="${clean.length>25?27:clean.length>16?34:43}" font-weight="800">${clean}</text><text x="300" y="755" text-anchor="middle" fill="#f4d8ff" font-family="Arial,sans-serif" font-size="19" letter-spacing="4">${genre}</text><text x="300" y="830" text-anchor="middle" fill="#d5c5ed" font-family="Arial,sans-serif" font-size="17" letter-spacing="6">COMING SOON</text><path d="M40 860H560" stroke="#fff" stroke-opacity=".35"/></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function posterFallback(title,genre="MOVIE"){
 const name=String(title||"MOVIE").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
 // Deterministic per-title artwork: every failed remote poster gets its own
 // cinematic palette and composition instead of the same generic placeholder.
 let hash=0; for(const ch of String(title||"MOVIE")) hash=(hash*31+ch.charCodeAt(0))>>>0;
 const palettes=[["#f05b45","#21102c"],["#36b6c8","#081d36"],["#e6a64b","#28152c"],["#a56bdf","#11142f"],["#5a9ce8","#101b3a"],["#d64b76","#250e24"],["#8aa94b","#14291f"],["#d1c07b","#20202b"]];
 const c=palettes[hash%palettes.length], variant=(hash>>>4)%5;
 const art=[
  `<circle cx="300" cy="390" r="205" fill="none" stroke="${c[0]}" stroke-width="7" opacity=".7"/><circle cx="300" cy="390" r="150" fill="${c[0]}" opacity=".18"/><path d="M70 660 300 210 530 660Z" fill="${c[0]}" opacity=".32"/>`,
  `<path d="M0 540 140 330 240 510 360 210 600 560V900H0Z" fill="${c[0]}" opacity=".48"/><circle cx="430" cy="250" r="100" fill="#fff" opacity=".28"/>`,
  `<path d="M300 145 365 350 555 420 365 490 300 700 235 490 45 420 235 350Z" fill="${c[0]}" opacity=".62"/><circle cx="300" cy="420" r="230" fill="none" stroke="#fff" opacity=".25" stroke-width="3"/>`,
  `<path d="M90 650Q160 250 300 300Q440 250 510 650Z" fill="${c[0]}" opacity=".4"/><path d="M150 620 300 260 450 620" fill="none" stroke="#fff" stroke-width="8" opacity=".35"/>`,
  `<g fill="none" stroke="${c[0]}" stroke-width="10" opacity=".65"><path d="M80 220 520 660M520 220 80 660M300 130V720M80 425H520"/><circle cx="300" cy="425" r="190"/></g>`
 ][variant];
 const shortName=name.length>28?name.slice(0,25)+"…":name;
 const font=shortName.length>22?27:shortName.length>15?34:42;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><radialGradient id="light"><stop stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="600" height="900" fill="url(#bg)"/><circle cx="300" cy="390" r="330" fill="url(#light)"/>${art}<path d="M0 640 600 560V900H0Z" fill="#070914" opacity=".88"/><text x="300" y="92" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="21" font-weight="700" letter-spacing="8">MOVIE MAGIC</text><path d="M60 675H540" stroke="#fff" stroke-opacity=".45"/><text x="300" y="745" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-size="${font}" font-weight="800">${shortName}</text><text x="300" y="805" text-anchor="middle" fill="#f3dfff" font-family="Arial,sans-serif" font-size="20" letter-spacing="4">${String(genre).toUpperCase().slice(0,22)}</text><text x="300" y="860" text-anchor="middle" fill="#d8c7ed" font-family="Arial,sans-serif" font-size="15" letter-spacing="5">CINEMATIC COLLECTION</text></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
const $ = s => document.querySelector(s);
const storageKey = "moviemagic_demo_bookings_v2";
const profileKey = "mm_profile";
const safeRead = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};
let activeMovie = null, activeTime = "", selectedSeats = new Set(), activeFilter = "All", activeStatus = "All";
const authUser=(()=>{try{return JSON.parse(localStorage.getItem("movieMagicDemoUser"))}catch(e){return null}})();
let profileName = (authUser&&authUser.name) || localStorage.getItem(profileKey) || "Movie Explorer";
let bookings = safeRead(storageKey, safeRead("moviemagic_demo_bookings_v1", []));
if (!Array.isArray(bookings) || API_BASE) bookings = [];
let activeTicketCode = null, cancelTarget = null;
const occupiedBase = new Set(); // No pre-reserved demo seats; only actual saved bookings can block a seat.
function safeText(v){return String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function movieStatus(movie){
  if (movie.releaseStatus === "UPCOMING" || (!movie.releaseStatus && (movie.rating === "UPCOMING" || movie.duration === "TBA"))) return "UPCOMING";
  if (/RE-RELEASE/i.test(movie.tag || "")) return "RERELEASE";
  return "NOW";
}
function persistBookings(){
  if (API_BASE) return;
  try { localStorage.setItem(storageKey, JSON.stringify(bookings)); }
  catch { toast("Storage is full. Clear old browser data to save more bookings."); }
}
function safeImage(img, title, genre){
  if (!img || img.dataset.mmFallbackBound) return;
  img.dataset.mmFallbackBound = "1";
  const swap = () => { if (img.dataset.mmSwapped) return; img.dataset.mmSwapped = "1"; img.src = posterFallback(title, genre); };
  img.addEventListener("error", swap, { once:true });
  if (img.complete && img.loading !== "lazy" && img.naturalWidth === 0 && img.getAttribute("src")) swap();
}
function notifyMovie(movie){
  const saved = safeRead("mm_notifications", []);
  if (saved.some(x => x.id === movie.id)) { toast("You're already on the reminder list for this movie."); return; }
  saved.push({id:movie.id,title:movie.title});
  try { localStorage.setItem("mm_notifications", JSON.stringify(saved)); toast("Reminder saved on this device for " + movie.title + "."); }
  catch { toast("Could not save reminder on this device."); }
}
function renderMovies(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const genre = $("#genreSelect").value;
  const sort = $("#sortSelect")?.value || "featured";
  let list = movies.filter(m => (activeFilter === "All" || m.genre === activeFilter) &&
    (genre === "All genres" || m.genre === genre) &&
    (!q || (m.title + " " + m.genre + " " + m.language + " " + m.tag).toLowerCase().includes(q)));
  const nowShowing = list.filter(m => movieStatus(m) === "NOW");
  const rereleases = list.filter(m => movieStatus(m) === "RERELEASE");
  const upcoming = list.filter(m => movieStatus(m) === "UPCOMING");
  const sortList = a => {
    if (sort === "title") a.sort((x,y)=>x.title.localeCompare(y.title));
    if (sort === "price-low") a.sort((x,y)=>x.price-y.price);
    if (sort === "price-high") a.sort((x,y)=>y.price-x.price);
  };
  sortList(nowShowing); sortList(rereleases); sortList(upcoming);
  const card = (m,i) => {
    const status = movieStatus(m), isUpcoming = status === "UPCOMING";
    const statusLabel = isUpcoming ? "COMING SOON" : status === "RERELEASE" ? "RE-RELEASE" : "NOW SHOWING";
    return `<article class="movie-card reveal-card" style="--card-index:${Math.min(i,12)}"><div class="movie-poster"><img src="${m.image || posterFallback(m.title,m.genre)}" alt="${safeText(m.title)} poster" loading="lazy"><div class="poster-overlay"></div><i class="glare"></i><span class="movie-tag">${safeText(m.tag)}</span><span class="movie-rating">${isUpcoming ? "✦ UPCOMING" : `★ ${safeText(m.rating === "UPCOMING" ? "—" : m.rating)}`}</span><span class="status-pill ${status.toLowerCase()}">${statusLabel}</span></div><div class="movie-info"><h3>${safeText(m.title)}</h3><div class="movie-meta">${safeText(m.genre)} &nbsp;•&nbsp; ${safeText(m.language)} &nbsp;•&nbsp; ${safeText(m.duration)}</div><div class="movie-bottom"><span class="price">${isUpcoming ? "Release details TBA" : `From ₹${m.price}`}</span><button class="book-btn ${isUpcoming ? "notify-btn" : ""}" data-${isUpcoming ? "notify" : "book"}="${m.id}">${isUpcoming ? "Remind me ♡" : "Book tickets ↗"}</button></div></div></article>`;
  };
  const showNow = activeStatus === "All" || activeStatus === "NOW";
  const showRereleases = activeStatus === "All" || activeStatus === "RERELEASE";
  const showUpcoming = activeStatus === "All" || activeStatus === "UPCOMING";
  $("#nowShowingShelf").classList.toggle("hidden",!showNow);
  $("#rereleaseShelf").classList.toggle("hidden",!showRereleases);
  $("#upcomingShelf").classList.toggle("hidden",!showUpcoming);
  $("#nowShowingGrid").innerHTML = nowShowing.map(card).join("");
  $("#rereleaseGrid").innerHTML = rereleases.map(card).join("");
  $("#upcomingMovieGrid").innerHTML = upcoming.map(card).join("");
  $("#nowShowingCount").textContent = `${nowShowing.length} ${nowShowing.length===1?"movie":"movies"}`;
  $("#rereleaseCount").textContent = `${rereleases.length} ${rereleases.length===1?"movie":"movies"}`;
  $("#upcomingCount").textContent = `${upcoming.length} ${upcoming.length===1?"movie":"movies"}`;
  $("#nowShowingEmpty").classList.toggle("hidden",!showNow||nowShowing.length>0);
  $("#rereleaseEmpty").classList.toggle("hidden",!showRereleases||rereleases.length>0);
  $("#upcomingEmpty").classList.toggle("hidden",!showUpcoming||upcoming.length>0);
  $("#emptyState").classList.toggle("hidden",list.length>0);
  $("#resultsCount").textContent = `${list.length} ${list.length===1?"movie":"movies"}`;
  document.querySelectorAll(".reveal-card img").forEach(img=>safeImage(img,img.alt.replace(/ poster$/i,""),"MOVIE"));
  observeCards();
}
function observeCards(){
  const cards = document.querySelectorAll(".reveal-card:not(.is-visible)");
  if (!("IntersectionObserver" in window)) { cards.forEach(c=>c.classList.add("is-visible")); return; }
  const io = new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("is-visible");io.unobserve(entry.target);}
  }),{threshold:.08});
  cards.forEach(c=>io.observe(c));
}
function openModal(id){const el=$("#"+id);el.classList.remove("hidden");document.body.style.overflow="hidden";const focus=el.querySelector("button,input");if(focus) setTimeout(()=>focus.focus(),50);}
function closeModal(id){$("#"+id).classList.add("hidden");if(!document.querySelector(".modal-backdrop:not(.hidden)"))document.body.style.overflow="";}
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2600);}
function getReservedSeats(movie,time){
  const reserved = new Set(occupiedBase);takenServer.forEach(x=>reserved.add(x));
  bookings.filter(b=>b.status!=="CANCELLED" && b.title===movie.title && b.time===time && (b.date||"")===showDate().toLocaleDateString("en-IN") && (b.theatreId||"default")===activeTheatreId())
    .forEach(b=>(b.seats||[]).forEach(s=>reserved.add(s)));
  return reserved;
}
function openBooking(movie){
  if(movieStatus(movie)==="UPCOMING"){notifyMovie(movie);return;}
  activeMovie=movie;activeDay=0;activeTime="";selectedSeats.clear();
  $("#bookingMovie").innerHTML=`<img src="${movie.image||posterFallback(movie.title,movie.genre)}" alt="${safeText(movie.title)} poster"><div><strong>${safeText(movie.title)}</strong><small>${safeText(movie.genre)} • ${safeText(movie.language)} • ${safeText(movie.duration)}</small></div>`;
  safeImage($("#bookingMovie img"),movie.title,movie.genre);
  renderTheatres();renderDays();renderShowtimes();
  renderSeats();updateSummary();openModal("bookingModal");refreshTaken();
}
function renderSeats(){
  if(!activeTime){$("#seatMap").innerHTML='<p class="muted no-shows">No shows available to book right now.</p>';return;}
  const rows="ABCDEF".split(""), reserved=getReservedSeats(activeMovie,activeTime);let html="";
  rows.forEach(r=>{for(let n=1;n<=9;n++){
    const id=r+n,off=reserved.has(id),selected=selectedSeats.has(id);
    html+=`<button style="--i:${rows.indexOf(r)*9+n}" class="seat ${off?"occupied":selected?"selected":""}" ${off?"disabled":""} data-seat="${id}" aria-label="Seat ${id}${off?", occupied":selected?", selected":", available"}" aria-pressed="${selected}">${id}</button>`;
  }});
  $("#seatMap").innerHTML=html;
}
function updateSummary(){
  $("#selectedSeats").textContent=selectedSeats.size?[...selectedSeats].sort().join(", "):"None";
  $("#totalAmount").textContent="₹"+(selectedSeats.size*(activeMovie?.price||0));
  $("#confirmBooking").disabled=!selectedSeats.size;
}
function renderBookings(){
  const active=bookings.filter(b=>b.status!=="CANCELLED");
  $("#bookingDot").style.display=active.length?"block":"none";
  $("#bookingDot").textContent=active.length>9?"9+":String(active.length);
  $("#bookingList").innerHTML=bookings.length?bookings.slice().reverse().map(b=>`<article class="booking-row"><img src="${b.image||posterFallback(b.title)}" alt="${safeText(b.title)} poster"><div class="booking-details"><strong>${safeText(b.title)}</strong><small>${safeText(b.date)} • ${safeText(b.time)}${b.theatre?" • "+safeText(b.theatre):""} • Seats: ${safeText((b.seats||[]).join(", "))}<br>Booking ID: ${safeText(b.code)} • ₹${Number(b.total)||0}${b.refund?`<br><span class="refund-line">↩ Refund ₹${b.refund.amount} to ${safeText(b.refund.to)} · ${safeText(b.refund.status)} · Ref ${safeText(b.refund.ref)}</span>`:""}</small></div><span class="booking-status ${b.status==="CANCELLED"?"cancelled":""}">${b.status||"CONFIRMED"}</span>${b.status!=="CANCELLED"?`<button class="cancel-booking" data-cancel="${safeText(b.code)}">Cancel</button>`:""}</article>`).join(""):`<div class="booking-empty">No bookings yet. Your next movie adventure is waiting.</div>`;
  document.querySelectorAll(".booking-row img").forEach(img=>safeImage(img,img.alt.replace(/ poster$/i,""),"MOVIE"));
}
const CONVENIENCE_FEE=10;
let payMethod="upi",payTimerId=null,payDeadline=0,payBusy=false;
function payAmounts(){const base=selectedSeats.size*(activeMovie?.price||0),fee=selectedSeats.size*CONVENIENCE_FEE;return{base,fee,total:base+fee};}
function makeBooking(){
  if(!activeMovie || !selectedSeats.size){toast("Choose at least one available seat.");return;}
  if(!authUser){toast("Please log in to confirm your booking.");closeModal("bookingModal");setTimeout(()=>{location.href="login.html#register";},600);return;}
  if(!upcomingTimes(activeMovie).includes(activeTime)){toast("That show has already started. Please pick another time.");renderShowtimes();selectedSeats.clear();renderSeats();updateSummary();return;}
  const nowReserved=getReservedSeats(activeMovie,activeTime);
  if([...selectedSeats].some(s=>nowReserved.has(s))){toast("One of those seats is no longer available. Please choose again.");selectedSeats.clear();renderSeats();updateSummary();return;}
  openPayment();
}
function openPayment(){
  const p=payAmounts(),seats=[...selectedSeats].sort().join(", ");
  $("#paySummary").innerHTML=`<div class="pay-movie"><strong>${safeText(activeMovie.title)}</strong><span>${safeText(activeTime)} · Seats ${safeText(seats)}</span></div>
    <div class="pay-line"><span>Tickets (${selectedSeats.size} × ₹${activeMovie.price})</span><span>₹${p.base}</span></div>
    <div class="pay-line"><span>Convenience fee</span><span>₹${p.fee}</span></div>
    <div class="pay-line pay-total"><span>Total payable</span><span>₹${p.total}</span></div>`;
  $("#payNow").textContent="Pay ₹"+p.total;$("#payError").textContent="";$("#payProcessing").classList.add("hidden");payBusy=false;
  ["upiId","cardNo","cardExp","cardCvv","cardName"].forEach(id=>$("#"+id).value="");
  setPayMethod("upi");
  closeModal("bookingModal");openModal("paymentModal");
  clearInterval(payTimerId);payDeadline=Date.now()+5*60*1000;tickPayTimer();payTimerId=setInterval(tickPayTimer,1000);
}
function tickPayTimer(){
  if($("#paymentModal").classList.contains("hidden")){clearInterval(payTimerId);return;}
  const left=Math.max(0,payDeadline-Date.now()),m=String(Math.floor(left/60000)).padStart(2,"0"),sec=String(Math.floor(left%60000/1000)).padStart(2,"0");
  $("#payTimer").textContent=m+":"+sec;$("#payTimer").classList.toggle("urgent",left<60000);
  if(left<=0&&!payBusy){clearInterval(payTimerId);closeModal("paymentModal");openModal("bookingModal");toast("Seat hold expired. Please confirm again.");}
}
function closePayment(){if(payBusy)return;clearInterval(payTimerId);closeModal("paymentModal");openModal("bookingModal");}
function setPayMethod(m){
  payMethod=m;$("#payError").textContent="";
  document.querySelectorAll("#payTabs .pay-tab").forEach(t=>t.classList.toggle("active",t.dataset.method===m));
  document.querySelectorAll(".pay-pane").forEach(p=>p.classList.toggle("hidden",p.dataset.pane!==m));
  const hints={upi:"Try UPI <b>demo@upi</b>. Use <b>fail@upi</b> to test a failed payment.",card:"Test card <b>4111 1111 1111 1111</b>, any future expiry, any CVV. Card <b>4000 0000 0000 0002</b> fails.",wallet:"Pick a wallet. The demo approves it instantly.",netbanking:"Pick a bank. The demo approves it instantly."};
  $("#payHint").innerHTML=hints[m];
}
function luhn(n){let sum=0,alt=false;for(let i=n.length-1;i>=0;i--){let d=+n[i];if(alt){d*=2;if(d>9)d-=9;}sum+=d;alt=!alt;}return sum%10===0;}
function validatePayment(){
  if(payMethod==="upi"){
    const v=$("#upiId").value.trim();
    if(!/^[a-z0-9._-]{2,}@[a-z]{2,}$/i.test(v))return{error:"Enter a valid UPI ID, for example name@upi."};
    return{ok:true,label:"UPI",detail:v,fail:/^fail@/i.test(v)};
  }
  if(payMethod==="card"){
    const num=$("#cardNo").value.replace(/\s/g,""),exp=$("#cardExp").value,cvv=$("#cardCvv").value,name=$("#cardName").value.trim();
    if(!/^\d{16}$/.test(num)||!luhn(num))return{error:"Enter a valid 16-digit card number."};
    const m=exp.match(/^(\d{2})\/(\d{2})$/);
    if(!m||+m[1]<1||+m[1]>12)return{error:"Enter expiry as MM/YY."};
    const now=new Date(),ey=2000+ +m[2],em=+m[1];
    if(ey<now.getFullYear()||(ey===now.getFullYear()&&em<now.getMonth()+1))return{error:"This card has expired."};
    if(!/^\d{3}$/.test(cvv))return{error:"Enter the 3-digit CVV."};
    if(name.length<2)return{error:"Enter the name on the card."};
    return{ok:true,label:"Card",detail:"•••• "+num.slice(-4),fail:num==="4000000000000002"};
  }
  if(payMethod==="wallet"){const w=document.querySelector("#walletOptions .active").dataset.wallet;return{ok:true,label:"Wallet",detail:w};}
  const bk=document.querySelector("#bankOptions .active").dataset.bank;return{ok:true,label:"Net banking",detail:bk};
}
function startPayment(){
  if(payBusy)return;
  const v=validatePayment();
  if(v.error){$("#payError").textContent=v.error;return;}
  $("#payError").textContent="";payBusy=true;
  $("#payProcText").textContent="Processing payment…";$("#payProcessing").classList.remove("hidden");
  setTimeout(()=>{$("#payProcText").textContent="Confirming with your bank…";},1100);
  setTimeout(()=>{
    payBusy=false;$("#payProcessing").classList.add("hidden");
    if(v.fail){$("#payError").textContent="Payment failed (demo). No money was charged. Try another method.";return;}
    clearInterval(payTimerId);
    finalizeBooking({method:v.label,detail:v.detail,ref:"TXN"+Math.random().toString(36).slice(2,10).toUpperCase()});
  },2300);
}
async function finalizeBooking(payment){
  const nowReserved=getReservedSeats(activeMovie,activeTime);
  if([...selectedSeats].some(s=>nowReserved.has(s))){closeModal("paymentModal");toast("A seat was just taken. Your demo payment was not charged. Please choose again.");selectedSeats.clear();renderSeats();updateSummary();openModal("bookingModal");return;}
  const p=payAmounts();let code="MM"+Math.random().toString(36).slice(2,8).toUpperCase();
  const booking={code,title:activeMovie.title,image:activeMovie.image,time:activeTime,date:showDate().toLocaleDateString("en-IN"),theatre:activeTheatre.name,theatreId:activeTheatre.id,seats:[...selectedSeats].sort(),base:p.base,fee:p.fee,total:p.total,payment,status:"CONFIRMED"};
  if(API_BASE){try{const d=await mmApi("POST","/api/bookings",{movieId:activeMovie.id,title:activeMovie.title,image:activeMovie.image,time:activeTime,day:activeDay,theatre:{id:activeTheatre.id,name:activeTheatre.name},seats:booking.seats,price:activeMovie.price,payment:{method:payment.method,ref:payment.ref}});Object.assign(booking,d.booking);code=booking.code}catch(e){closeModal("paymentModal");toast(e.message);selectedSeats.clear();await refreshTaken();renderSeats();updateSummary();openModal("bookingModal");return}}
  bookings.push(booking);persistBookings();activeTicketCode=code;renderBookings();
  $("#successText").textContent=`${booking.title} is booked. Your seats are saved for ${booking.time}.`;
  $("#ticketPreview").innerHTML=`<img class="ticket-poster" src="${booking.image||posterFallback(booking.title,"MOVIE")}" alt="${safeText(booking.title)} poster"><div class="ticket-info"><strong>${safeText(booking.title)}</strong><br>${safeText(booking.date)} • ${safeText(booking.time)}${booking.theatre?"<br>THEATRE: "+safeText(booking.theatre):""}<br>SEATS: ${safeText(booking.seats.join(", "))}<br>BOOKING ID: ${safeText(booking.code)}<br>PAID: ₹${booking.total} via ${safeText(payment.method)}<br><span class="paid-ref">Ref ${safeText(payment.ref)} · demo</span></div>`;safeImage($("#ticketPreview img"),booking.title,"MOVIE");
  closeModal("paymentModal");openModal("successModal");window.confetti&&window.confetti();
}
/* Compact QR encoder: byte mode, error correction level M, versions 1-10 (adapted from the public-domain-style algorithm used by Nayuki's QR generator). */
function qrEncode(text){
  const ECC=[-1,10,16,26,18,24,16,18,22,22,26],BLK=[-1,1,1,1,2,2,4,4,4,5,5];
  const data=Array.from(new TextEncoder().encode(text));
  const rawMods=v=>{let r=(16*v+128)*v+64;if(v>=2){const a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36;}return r;};
  const rawCw=v=>Math.floor(rawMods(v)/8),dataCw=v=>rawCw(v)-ECC[v]*BLK[v];
  let ver=1;for(;ver<=10;ver++){const cc=ver<10?8:16;if(4+cc+data.length*8<=dataCw(ver)*8)break;}
  if(ver>10)throw new Error("QR text too long");
  const bits=[];const put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push((val>>>i)&1);};
  put(4,4);put(data.length,ver<10?8:16);data.forEach(b=>put(b,8));
  const cap=dataCw(ver)*8;put(0,Math.min(4,cap-bits.length));put(0,(8-bits.length%8)%8);
  for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)put(p,8);
  const cw=[];for(let i=0;i<bits.length;i+=8){let b=0;for(let j=0;j<8;j++)b=b<<1|bits[i+j];cw.push(b);}
  // Reed-Solomon
  const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z;};
  const rsDiv=deg=>{const r=new Array(deg).fill(0);r[deg-1]=1;let root=1;for(let i=0;i<deg;i++){for(let j=0;j<r.length;j++){r[j]=mul(r[j],root);if(j+1<r.length)r[j]^=r[j+1];}root=mul(root,2);}return r;};
  const rsRem=(d,div)=>{const r=new Array(div.length).fill(0);for(const b of d){const f=b^r.shift();r.push(0);div.forEach((c,i)=>r[i]^=mul(c,f));}return r;};
  const nb=BLK[ver],el=ECC[ver],raw=rawCw(ver),ns=nb-raw%nb,sl=Math.floor(raw/nb),div=rsDiv(el);
  const blocks=[];for(let i=0,k=0;i<nb;i++){const len=sl-el+(i<ns?0:1);const d=cw.slice(k,k+len);k+=len;const e=rsRem(d,div);if(i<ns)d.push(0);blocks.push(d.concat(e));}
  const all=[];for(let i=0;i<blocks[0].length;i++)blocks.forEach((b,j)=>{if(i!==sl-el||j>=ns)all.push(b[i]);});
  // matrix
  const n=ver*4+17,M=Array.from({length:n},()=>new Array(n).fill(false)),F=Array.from({length:n},()=>new Array(n).fill(false));
  const setF=(x,y,d)=>{M[y][x]=d;F[y][x]=true;};
  for(let i=0;i<n;i++){setF(6,i,i%2===0);setF(i,6,i%2===0);}
  const finder=(x,y)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<n&&yy>=0&&yy<n)setF(xx,yy,d!==2&&d!==4);}};
  finder(3,3);finder(n-4,3);finder(3,n-4);
  const ap=[];if(ver>1){const na=Math.floor(ver/7)+2,step=Math.ceil((ver*4+4)/(na*2-2))*2;ap.push(6);for(let pos=n-7;ap.length<na;pos-=step)ap.splice(1,0,pos);}
  ap.forEach((ax,i)=>ap.forEach((ay,j)=>{if((i===0&&j===0)||(i===0&&j===ap.length-1)||(i===ap.length-1&&j===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)setF(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);}));
  const fmt=mask=>{const d=mask;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>((b>>>i)&1)===1;
    for(let i=0;i<=5;i++)setF(8,i,g(i));setF(8,7,g(6));setF(8,8,g(7));setF(7,8,g(8));for(let i=9;i<15;i++)setF(14-i,8,g(i));
    for(let i=0;i<8;i++)setF(n-1-i,8,g(i));for(let i=8;i<15;i++)setF(8,n-15+i,g(i));setF(8,n-8,true);};
  fmt(0);
  if(ver>=7){let r=ver;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(ver<<12)|r;for(let i=0;i<18;i++){const c=((b>>>i)&1)===1,a=n-11+i%3,bb=Math.floor(i/3);setF(a,bb,c);setF(bb,a,c);}}
  // data
  let bi=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<n;v++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-v:v;if(!F[y][x]&&bi<all.length*8){M[y][x]=((all[bi>>>3]>>>(7-(bi&7)))&1)===1;bi++;}}}
  const mk=[(x,y)=>(x+y)%2===0,(x,y)=>y%2===0,(x,y)=>x%3===0,(x,y)=>(x+y)%3===0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2===0,(x,y)=>x*y%2+x*y%3===0,(x,y)=>(x*y%2+x*y%3)%2===0,(x,y)=>((x+y)%2+x*y%3)%2===0];
  const apply=m=>{for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!F[y][x]&&mk[m](x,y))M[y][x]=!M[y][x];};
  const penalty=()=>{let p=0,dark=0;const rows=[],cols=[];
    for(let y=0;y<n;y++){rows.push(M[y].map(v=>v?"1":"0").join(""));}
    for(let x=0;x<n;x++){let s="";for(let y=0;y<n;y++)s+=M[y][x]?"1":"0";cols.push(s);}
    [...rows,...cols].forEach(s=>{(s.match(/0{5,}|1{5,}/g)||[]).forEach(r=>p+=r.length-2);p+=40*(s.match(/(?=00001011101|10111010000)/g)||[]).length;});
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(M[y][x])dark++;if(x<n-1&&y<n-1&&M[y][x]===M[y][x+1]&&M[y][x]===M[y+1][x]&&M[y][x]===M[y+1][x+1])p+=3;}
    const t=n*n;p+=(Math.ceil(Math.abs(dark*20-t*10)/t)-1)*10;return p;};
  let best=0,bp=1e9;for(let m=0;m<8;m++){apply(m);fmt(m);const p=penalty();if(p<bp){bp=p;best=m;}apply(m);}
  apply(best);fmt(best);return M;
}
function loadTicketImage(src){
  return new Promise(res=>{
    const img=new Image();let done=false;
    const finish=ok=>{if(done)return;done=true;res(ok?img:null);};
    img.crossOrigin="anonymous";
    img.onload=()=>finish(true);img.onerror=()=>finish(false);
    setTimeout(()=>finish(false),4000);
    img.src=src;
  });
}
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
async function downloadTicket(){
  const b=bookings.find(x=>x.code===activeTicketCode) || bookings.filter(x=>x.status!=="CANCELLED").slice(-1)[0];
  if(!b){toast("No confirmed ticket found.");return;}
  toast("Preparing your ticket PDF…");
  const W=1000,H=440,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
  const F='"DM Sans","Space Grotesk",Arial,sans-serif';
  // background
  const bg=c.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#2a1040");bg.addColorStop(1,"#0e0719");
  rrect(c,0,0,W,H,28);c.fillStyle=bg;c.fill();
  c.save();rrect(c,0,0,W,H,28);c.clip();
  const glow=c.createRadialGradient(W*.85,0,10,W*.85,0,380);glow.addColorStop(0,"rgba(214,60,220,.35)");glow.addColorStop(1,"rgba(214,60,220,0)");c.fillStyle=glow;c.fillRect(0,0,W,H);
  // poster
  let img=await loadTicketImage(b.image||"");
  if(!img)img=await loadTicketImage(posterFallback(b.title,"MOVIE"));
  const px=30,py=30,pw=240,ph=H-60;
  c.save();rrect(c,px,py,pw,ph,18);c.clip();
  if(img){const r=Math.max(pw/img.width,ph/img.height),w=img.width*r,h=img.height*r;c.drawImage(img,px+(pw-w)/2,py+(ph-h)/2,w,h);}
  else{c.fillStyle="#3a1a55";c.fillRect(px,py,pw,ph);}
  c.restore();
  c.strokeStyle="rgba(255,160,240,.5)";c.lineWidth=2;rrect(c,px,py,pw,ph,18);c.stroke();
  // text
  const tx=310,colW=215;
  c.fillStyle="#d9a8ff";c.font=`700 15px ${F}`;c.fillText("M O V I E   M A G I C   ·   E - T I C K E T",tx,60);
  c.fillStyle="#fff";c.font=`700 38px ${F}`;
  let t=b.title;while(c.measureText(t).width>450&&t.length>3)t=t.slice(0,-2);if(t!==b.title)t=t.trim()+"…";
  c.fillText(t,tx,112);
  const rows=[["DATE",b.date],["SHOWTIME",b.time],["SEATS",(b.seats||[]).join(", ")],["TOTAL","₹"+b.total]];
  rows.forEach((r,i)=>{const x=tx+(i%2)*250,y=175+Math.floor(i/2)*85;
    c.fillStyle="#a99abf";c.font=`600 13px ${F}`;c.fillText(r[0].split("").join(" "),x,y);
    c.fillStyle="#fff";c.font=`600 24px ${F}`;let v=String(r[1]);while(c.measureText(v).width>colW&&v.length>3)v=v.slice(0,-2);c.fillText(v,x,y+32);});
  if(b.payment){c.fillStyle="#58f0b9";c.font=`700 13px ${F}`;c.fillText("✓ PAID · "+String(b.payment.method).toUpperCase()+" · DEMO",tx+250,175+85+32+24);}
  c.fillStyle="#cdb6ee";c.font=`500 15px ${F}`;c.fillText("Scan the QR code at the entrance",tx,H-62);
  c.fillStyle="rgba(255,255,255,.4)";c.font=`500 12px ${F}`;c.fillText("Demo ticket · not valid for cinema entry",tx,H-34);
  // tear-off stub with real QR code
  c.setLineDash([8,8]);c.strokeStyle="rgba(255,255,255,.28)";c.lineWidth=2;c.beginPath();c.moveTo(790,28);c.lineTo(790,H-28);c.stroke();c.setLineDash([]);
  const qrText=("MM|"+b.code+"|"+String(b.title).slice(0,14)+"|"+b.time+"|"+(b.seats||[]).join(",")).slice(0,60);
  const Q=qrEncode(qrText),qn=Q.length,qm=Math.floor(176/(qn+4)),qs=qm*qn;
  const sx=815,sy=48,sw=170;
  rrect(c,sx,sy,sw,sw,16);c.fillStyle="#fff";c.fill();
  const ox=sx+Math.floor((sw-qs)/2),oy=sy+Math.floor((sw-qs)/2);
  c.fillStyle="#12071f";for(let y=0;y<qn;y++)for(let x=0;x<qn;x++)if(Q[y][x])c.fillRect(ox+x*qm,oy+y*qm,qm,qm);
  c.textAlign="center";
  c.fillStyle="#a99abf";c.font=`600 12px ${F}`;c.fillText("S C A N   A T   E N T R Y",sx+sw/2,sy+sw+28);
  c.fillStyle="#a99abf";c.font=`600 12px ${F}`;c.fillText("B O O K I N G   I D",sx+sw/2,sy+sw+78);
  c.fillStyle="#ff9be9";c.font=`700 28px ${F}`;c.fillText(b.code,sx+sw/2,sy+sw+112);
  c.textAlign="left";
  c.restore();
  // ---- Full A4 page with brand design ----
  const PWpx=1240,PHpx=1754,pg=document.createElement("canvas");pg.width=PWpx;pg.height=PHpx;const g=pg.getContext("2d");
  const bg2=g.createLinearGradient(0,0,PWpx,PHpx);bg2.addColorStop(0,"#1d0a33");bg2.addColorStop(.55,"#0f0620");bg2.addColorStop(1,"#08030f");
  g.fillStyle=bg2;g.fillRect(0,0,PWpx,PHpx);
  const glow2=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(0,0,PWpx,PHpx);};
  glow2(1100,150,650,"rgba(214,60,220,.30)");glow2(100,1500,700,"rgba(90,80,255,.22)");
  // film strips
  const strip=y=>{g.fillStyle="rgba(255,255,255,.07)";g.fillRect(0,y,PWpx,46);g.fillStyle="#0b0516";for(let x=14;x<PWpx;x+=46){rrect(g,x,y+13,22,20,5);g.fill();}};
  strip(0);strip(PHpx-46);
  // sparkle helper
  const spark=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill();};
  [[170,330,10],[1080,470,14],[960,300,8],[240,1010,9],[1050,1100,12],[620,250,7]].forEach(p=>spark(p[0],p[1],p[2],"rgba(255,190,245,.7)"));
  // brand
  g.textAlign="center";
  const lg=g.createLinearGradient(PWpx/2-300,0,PWpx/2+300,0);lg.addColorStop(0,"#ff4fcf");lg.addColorStop(.5,"#b45cff");lg.addColorStop(1,"#6f7bff");
  // logo badge
  g.save();g.translate(PWpx/2,175);const lb=g.createLinearGradient(-50,-50,50,50);lb.addColorStop(0,"#ff4fcf");lb.addColorStop(1,"#6f6bff");
  rrect(g,-50,-50,100,100,28);g.fillStyle=lb;g.shadowColor="rgba(220,80,240,.7)";g.shadowBlur=40;g.fill();g.restore();
  g.fillStyle="#fff";g.beginPath();g.moveTo(-18+PWpx/2,128);g.lineTo(-18+PWpx/2,222);g.lineTo(32+PWpx/2,175);g.closePath();g.fill();
  g.font=`700 96px ${F}`;
  const mw=g.measureText("Movie ").width;g.textAlign="left";
  g.font=`700 96px ${F}`;const fullW=g.measureText("Movie Magic").width;const bx=PWpx/2-fullW/2;
  g.fillStyle="#fff";g.fillText("Movie ",bx,350);g.fillStyle=lg;g.fillText("Magic",bx+mw,350);
  g.textAlign="center";g.fillStyle="#cdb6ee";g.font=`500 26px ${F}`;
  g.fillText("B O O K   Y O U R   N E X T   E X P E R I E N C E",PWpx/2,408);
  // divider
  const dv=g.createLinearGradient(200,0,1040,0);dv.addColorStop(0,"rgba(255,255,255,0)");dv.addColorStop(.5,"rgba(255,140,235,.8)");dv.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=dv;g.fillRect(200,452,840,2);
  // confirmed pill
  rrect(g,PWpx/2-225,488,450,62,31);g.fillStyle="rgba(30,200,140,.16)";g.fill();g.strokeStyle="rgba(60,230,170,.7)";g.lineWidth=2;g.stroke();
  g.fillStyle="#58f0b9";g.font=`700 24px ${F}`;g.fillText("✓   B O O K I N G   C O N F I R M E D",PWpx/2,528);
  // ticket
  const tw=1040,th=tw*H/W,tX=100,tY=600;
  g.save();g.shadowColor="rgba(190,70,230,.45)";g.shadowBlur=60;g.shadowOffsetY=20;g.drawImage(cv,tX,tY,tw,th);g.restore();
  // info section
  let iy=tY+th+85;
  g.textAlign="left";g.fillStyle="#fff";g.font=`700 40px ${F}`;g.fillText("Before you go",100,iy);
  g.fillStyle=lg;g.fillRect(100,iy+18,90,5);
  const steps=[["1","Arrive early","Reach the cinema 15 minutes before the show starts."],["2","Show your ticket","Show this ticket and the booking ID at the counter."],["3","Enjoy the movie","Find your seat, settle in and let the magic begin."]];
  steps.forEach((st,i)=>{const sx=100+i*355,sy=iy+70;
    rrect(g,sx,sy,330,256,26);g.fillStyle="rgba(255,255,255,.05)";g.fill();g.strokeStyle="rgba(255,150,240,.25)";g.lineWidth=2;g.stroke();
    g.beginPath();g.arc(sx+58,sy+62,30,0,7);g.fillStyle=lg;g.fill();
    g.fillStyle="#fff";g.font=`700 30px ${F}`;g.textAlign="center";g.fillText(st[0],sx+58,sy+73);g.textAlign="left";
    g.font=`700 28px ${F}`;g.fillText(st[1],sx+28,sy+130);
    g.fillStyle="#b9a8d6";g.font=`500 21px ${F}`;
    const words=st[2].split(" ");let line="",ly=sy+170;
    words.forEach(w2=>{const t2=line?line+" "+w2:w2;if(g.measureText(t2).width>270){g.fillText(line,sx+28,ly);line=w2;ly+=30;}else line=t2;});g.fillText(line,sx+28,ly);});
  // thank you
  const ty=iy+388;
  g.textAlign="center";g.fillStyle="#fff";g.font=`700 44px ${F}`;g.fillText("Thank you for booking with",PWpx/2,ty);
  g.font=`700 60px ${F}`;g.fillStyle=lg;g.fillText("Movie Magic ✦",PWpx/2,ty+78);
  spark(PWpx/2-330,ty+50,16,"rgba(255,190,245,.8)");spark(PWpx/2+330,ty+50,16,"rgba(255,190,245,.8)");
  // footer
  g.fillStyle="rgba(255,255,255,.35)";g.font=`500 20px ${F}`;
  g.fillText("Booking ID "+b.code+"  ·  Generated "+new Date().toLocaleString(),PWpx/2,PHpx-92);
  g.fillText("Seats once booked can be cancelled from My bookings in the app.",PWpx/2,PHpx-62);
  pg.toBlob(async blob=>{
    if(!blob){toast("Could not create ticket.");return;}
    try{
      const jpg=new Uint8Array(await blob.arrayBuffer());
      const pdf=buildTicketPdf(jpg,PWpx,PHpx);
      const url=URL.createObjectURL(new Blob([pdf],{type:"application/pdf"})),a=document.createElement("a");
      a.href=url;a.download=`MovieMagic-${b.code}.pdf`;document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),4000);toast("Ticket PDF downloaded.");
    }catch(e){toast("Could not create PDF.");}
  },"image/jpeg",0.95);
}
function buildTicketPdf(jpg,iw,ih){
  const enc=new TextEncoder(),PW=595,PH=842;
  const parts=[],offsets=[];let len=0;
  const push=d=>{const u=typeof d==="string"?enc.encode(d):d;parts.push(u);len+=u.length;};
  const obj=(n,body)=>{offsets[n]=len;push(`${n} 0 obj\n${body}\nendobj\n`);};
  push("%PDF-1.4\n");
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  offsets[4]=len;push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);push(jpg);push("\nendstream\nendobj\n");
  const content=`q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  obj(5,`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  const xref=len;let t=`xref\n0 6\n0000000000 65535 f \n`;
  for(let i=1;i<=5;i++)t+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
  t+=`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;push(t);
  const out=new Uint8Array(len);let p=0;for(const u of parts){out.set(u,p);p+=u.length;}
  return out;
}
$("#movies").addEventListener("click",e=>{
  const book=e.target.closest("[data-book]"), notify=e.target.closest("[data-notify]");
  if(book){const movie=movies.find(m=>m.id===Number(book.dataset.book));if(movie)openBooking(movie);}
  if(notify){const movie=movies.find(m=>m.id===Number(notify.dataset.notify));if(movie)notifyMovie(movie);}
});
$("#filterRow").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll("#filterRow .filter").forEach(x=>x.classList.toggle("active",x===b));b.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"});renderMovies();});
$("#statusFilters").addEventListener("click",e=>{const b=e.target.closest("[data-status]");if(!b)return;activeStatus=b.dataset.status;document.querySelectorAll("#statusFilters .filter").forEach(x=>x.classList.toggle("active",x===b));b.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"});renderMovies();});
$("#searchBtn").addEventListener("click",renderMovies);$("#searchInput").addEventListener("input",renderMovies);$("#genreSelect").addEventListener("change",renderMovies);$("#sortSelect").addEventListener("change",renderMovies);
$("#showtimeRow").addEventListener("click",e=>{const b=e.target.closest("[data-time]");if(!b)return;activeTime=b.dataset.time;selectedSeats.clear();document.querySelectorAll(".showtime").forEach(x=>x.classList.toggle("active",x===b));renderSeats();updateSummary();refreshTaken();});
$("#seatMap").addEventListener("click",e=>{const b=e.target.closest("[data-seat]");if(!b||b.disabled)return;const id=b.dataset.seat;selectedSeats.has(id)?selectedSeats.delete(id):selectedSeats.add(id);b.classList.toggle("selected",selectedSeats.has(id));b.setAttribute("aria-pressed",String(selectedSeats.has(id)));updateSummary();});
$("#confirmBooking").addEventListener("click",makeBooking);
$("#payBack").addEventListener("click",closePayment);
$("#payNow").addEventListener("click",startPayment);
$("#payTabs").addEventListener("click",e=>{const t=e.target.closest("[data-method]");if(t&&!payBusy)setPayMethod(t.dataset.method);});
document.querySelectorAll(".pay-chips [data-upi]").forEach(b=>b.addEventListener("click",()=>{const i=$("#upiId"),base=i.value.split("@")[0]||"demo";i.value=base+b.dataset.upi;i.focus();}));
["#walletOptions","#bankOptions"].forEach(sel=>$(sel).addEventListener("click",e=>{const o=e.target.closest(".pay-opt");if(!o)return;document.querySelectorAll(sel+" .pay-opt").forEach(x=>x.classList.toggle("active",x===o));}));
$("#cardNo").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();});
$("#cardExp").addEventListener("input",e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);e.target.value=v;});
$("#cardCvv").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,3);});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(back=>back.addEventListener("click",e=>{if(e.target===back)closeModal(back.id);}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const open=document.querySelector(".modal-backdrop:not(.hidden)");if(open)closeModal(open.id);}});
$("#cartBtn").addEventListener("click",()=>$("#my-bookings").scrollIntoView({behavior:"smooth"}));
$("#profileBtn").addEventListener("click",()=>{if(!authUser){location.href="login.html#register";return;}$("#nameInput").value=profileName;openModal("profileModal");});
$("#saveProfile").addEventListener("click",()=>{profileName=$("#nameInput").value.trim()||"Movie Explorer";localStorage.setItem(profileKey,profileName);$("#profileBtn").textContent=profileName.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();closeModal("profileModal");toast("Profile updated on this device.");});
$("#profileBtn").textContent=profileName.split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
function refundFor(item){
  const fee=Number(item.fee)||0,amount=Math.max(0,(Number(item.total)||0)-fee);
  const p=item.payment,to=p?(p.method+(p.detail?" ("+p.detail+")":"")):"your original payment method";
  return{amount,fee,to};
}
$("#bookingList").addEventListener("click",e=>{const b=e.target.closest("[data-cancel]");if(!b)return;cancelTarget=b.dataset.cancel;const item=bookings.find(x=>x.code===cancelTarget);const r=item?refundFor(item):{amount:0,fee:0,to:""};$("#cancelText").textContent=`Cancel your booking for ${item?.title||"this movie"}? Its seats will become available again. You'll get ₹${r.amount} back to ${r.to}${r.fee?` (the ₹${r.fee} convenience fee is not refundable)`:""}. Demo refund only.`;openModal("cancelModal");});
$("#confirmCancel").addEventListener("click",async()=>{if(API_BASE&&cancelTarget){try{await mmApi("POST","/api/bookings/"+cancelTarget+"/cancel")}catch(e){toast(e.message);closeModal("cancelModal");return}}const item=bookings.find(x=>x.code===cancelTarget);let r=null;if(item){r=refundFor(item);item.status="CANCELLED";item.refund={amount:r.amount,to:r.to,status:"Initiated",ref:"RFD"+Math.random().toString(36).slice(2,9).toUpperCase(),date:new Date().toLocaleDateString("en-IN")};persistBookings();renderBookings();if(activeMovie)renderSeats();}closeModal("cancelModal");if(item){$("#refundAmount").textContent="₹"+item.refund.amount;$("#refundDetails").innerHTML=`<div><span>Booking</span><strong>${safeText(item.title)} · ${safeText(item.code)}</strong></div><div><span>Refund to</span><strong>${safeText(item.refund.to)}</strong></div><div><span>Reference</span><strong>${safeText(item.refund.ref)}</strong></div><div><span>Expected in</span><strong>3–5 working days</strong></div>${r.fee?`<div><span>Not refunded</span><strong>₹${r.fee} convenience fee</strong></div>`:""}`;openModal("refundModal");}cancelTarget=null;});
$("#downloadTicket").addEventListener("click",downloadTicket);
$("#locationInput").addEventListener("change",()=>toast("Location saved for this demo: "+$("#locationInput").value.trim()));
$("#movieCountStat").textContent=String(movies.length);
document.querySelectorAll("img").forEach(img=>safeImage(img,img.alt.replace(/ poster$/i,""),"MOVIE"));
$("#searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")renderMovies();});
renderMovies();renderBookings();

/* ===== Review fixes + effects ===== */
if(authUser){$("#authLink").style.display="none";$("#logoutBtn").style.display="";}
$("#logoutBtn").addEventListener("click",()=>{localStorage.removeItem("movieMagicDemoUser");localStorage.removeItem("mm_token");location.reload();});
(()=>{
const fine=matchMedia("(pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const mk=(c,t="div")=>{const e=document.createElement(t);e.className=c;document.body.appendChild(e);return e};
// splash
const sp=mk("splash");sp.innerHTML='<i></i>MOVIE MAGIC';setTimeout(()=>{sp.classList.add("out");setTimeout(()=>sp.remove(),700)},calm?0:950);
// scroll progress bar
const bar=mk("scroll-bar");addEventListener("scroll",()=>{const h=document.documentElement;bar.style.transform="scaleX("+h.scrollTop/((h.scrollHeight-h.clientHeight)||1)+")"},{passive:true});
// count-up stat
const st=$("#movieCountStat"),to=+st.textContent;if(!calm&&to){let t0;const f=t=>{t0=t0||t;const p=Math.min((t-t0)/1300,1);st.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
// scroll reveal for sections
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll(".section-heading,.step-card,.search-panel,.how-section .eyebrow").forEach((e,i)=>{e.classList.add("rv");e.style.transitionDelay=(i%3)*90+"ms";io?io.observe(e):e.classList.add("in")});
// movie card 3D tilt + glare
const g=$("#movies");
g.addEventListener("pointermove",e=>{if(!fine||calm)return;const p=e.target.closest(".movie-poster");if(!p)return;const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.setProperty("--ry",x*12+"deg");p.style.setProperty("--rx",-y*12+"deg");p.style.setProperty("--gx",(x+.5)*100+"%");p.style.setProperty("--gy",(y+.5)*100+"%")});
g.addEventListener("pointerout",e=>{const p=e.target.closest(".movie-poster");if(p&&!p.contains(e.relatedTarget)){p.style.setProperty("--rx","0deg");p.style.setProperty("--ry","0deg")}});
// hero parallax + cursor glow
const hero=$(".hero");if(fine&&!calm){hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--px",((e.clientX-r.left)/r.width-.5).toFixed(3));hero.style.setProperty("--py",((e.clientY-r.top)/r.height-.5).toFixed(3))});
const cg=mk("cursor-glow");addEventListener("pointermove",e=>{cg.style.opacity=1;cg.style.transform="translate("+e.clientX+"px,"+e.clientY+"px)"},{passive:true})}
// button ripple
document.addEventListener("click",e=>{if(calm)return;const b=e.target.closest(".primary-btn,.book-btn,.search-btn,.filter,.showtime");if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement("span");s.className="rip";s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";b.appendChild(s);setTimeout(()=>s.remove(),650)});
// staggered seat entrance
const _rs=renderSeats;renderSeats=function(){_rs();const m=$("#seatMap");m.classList.add("enter");clearTimeout(renderSeats.t);renderSeats.t=setTimeout(()=>m.classList.remove("enter"),1500)};
// confetti
window.confetti=()=>{if(calm)return;const c=mk("confetti","canvas"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const cols=["#ff4fc8","#a66cff","#43e6d2","#ffd166"],p=[...Array(140)].map(()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,w:4+Math.random()*5,c:cols[Math.random()*4|0],a:1,r:Math.random()*6}));(function f(){x.clearRect(0,0,c.width,c.height);let n=0;p.forEach(q=>{q.vy+=.38;q.x+=q.vx;q.y+=q.vy;q.r+=.2;q.a-=.007;if(q.a>0){n++;x.globalAlpha=q.a;x.fillStyle=q.c;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillRect(0,0,q.w,q.w*1.6);x.restore()}});n?requestAnimationFrame(f):c.remove()})()};
})();

/* ===== AWS backend mode (active only when API_BASE is set in api.js) ===== */
var takenServer=new Set();
async function refreshTaken(){if(!API_BASE||!activeMovie||!activeTime)return;try{const d=await mmApi("GET","/api/seats?movieId="+activeMovie.id+"&time="+encodeURIComponent(activeTime)+"&day="+activeDay+"&theatre="+encodeURIComponent(activeTheatre.id));takenServer=new Set(d.seats);renderSeats();updateSummary()}catch(e){}}
if(API_BASE&&authUser)mmApi("GET","/api/bookings").then(d=>{bookings=d.bookings;renderBookings()}).catch(e=>toast(e.message));

/* ===== Header search button + admin movie editor ===== */
const origMovies=JSON.parse(JSON.stringify(movies));
const EDIT_KEY="mm_movie_edits",EDIT_FIELDS=["title","genre","language","duration","rating","price","tag","image","times","releaseStatus"];
const isAdmin=!!authUser&&(API_BASE?authUser.admin===true:(typeof ADMIN_EMAILS!=="undefined"&&ADMIN_EMAILS.map(e=>e.toLowerCase()).includes(String(authUser.email).toLowerCase())));
let movieEdits={},editId=null,creatingMovie=false;
function applyEdits(){
  movies.splice(0,movies.length,...origMovies.map(o=>({...o})));
  Object.entries(movieEdits).forEach(([id,e])=>{
    if(e.deleted){const n=movies.findIndex(m=>m.id===+id);if(n>=0)movies.splice(n,1);return}
    let m=movies.find(x=>x.id===+id);
    if(!m&&e.custom){m={id:+id};movies.push(m)}
    if(m)EDIT_FIELDS.forEach(k=>{if(k in e)m[k]=e[k]});
  });
}
async function refreshMovieCatalogue(){
   if(!API_BASE)return;
   try{
     const latest=await mmApi("GET","/api/movies");
     movieEdits=latest.edits||{};
     applyEdits();
     renderMovies();
     if(isAdmin)adminRows();
   }catch(e){console.warn("Could not refresh movie catalogue:",e.message)}
 }
 (async()=>{
   if(API_BASE){await refreshMovieCatalogue()}
   else{try{movieEdits=JSON.parse(localStorage.getItem(EDIT_KEY)||"{}")}catch(e){movieEdits={}}applyEdits();renderMovies()}
 })();
 // Refresh shared movie data when a user returns to the website/tab.
 if(API_BASE){
   window.addEventListener("focus",refreshMovieCatalogue);
   document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshMovieCatalogue()});
 }
document.querySelector(".top-actions").insertAdjacentHTML("afterbegin",'<button class="icon-btn" id="navSearchBtn" aria-label="Search movies">🔍</button>'+(isAdmin?'<button class="icon-btn" id="adminBtn" aria-label="Admin: edit movies">⚙</button>':""));
$("#navSearchBtn").onclick=()=>{$("#movies").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#searchInput").focus(),450)};
if(isAdmin){
  const fld=(k,l,t="text")=>`<label class="input-label" for="ed_${k}">${l}</label><input class="modal-input" id="ed_${k}" type="${t}" autocomplete="off">`;
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop hidden" id="adminModal"><section class="modal-card admin-card" role="dialog" aria-modal="true"><button class="close-btn" data-aclose="adminModal">×</button><div class="modal-kicker">ADMIN</div><h2>Manage <span class="gradient-text">movies.</span></h2><button class="primary-btn full-btn" id="addMovieBtn" type="button">+ Add movie <span>→</span></button><input class="modal-input" id="adminSearch" type="search" placeholder="Search movies…" aria-label="Search movies"><div id="adminList"></div><p class="muted admin-note">${API_BASE?"Changes are saved on the server for everyone.":"Demo mode: changes are saved in this browser only."}</p></section></div>
<div class="modal-backdrop hidden" id="editModal"><section class="modal-card admin-card" role="dialog" aria-modal="true"><button class="close-btn" data-aclose="editModal">×</button><div class="modal-kicker" id="editKicker">EDIT MOVIE</div><h2 id="editTitle"></h2><div class="poster-upload-panel"><div class="modal-kicker">MOVIE POSTER</div><label class="input-label" for="posterFile">Upload poster from this device (optional)</label><input id="posterFile" class="poster-file-input" type="file" accept="image/jpeg,image/png,image/webp"><p class="muted poster-upload-help">JPG, PNG or WebP · Choose an image to upload securely.</p><div class="poster-preview-wrap"><img id="posterPreview" alt="Poster preview" class="poster-preview hidden"><span id="posterPreviewEmpty" class="muted">No poster preview</span></div><p class="admin-err" id="posterUploadMsg" role="status"></p></div>${fld("title","Title")}${fld("genre","Genre")}${fld("language","Language")}${fld("duration","Duration (2h 30m, or TBA)")}${fld("rating","Rating (7.8, or UPCOMING)")}${fld("price","Ticket price (₹50 to ₹1000)","number")}${fld("tag","Tag line")}${fld("image","Poster link (https://…, optional)","url")}${fld("times","Showtimes, comma separated (10:30 AM, 2:15 PM)")}<label class="input-label" for="ed_releaseStatus">Movie section</label><select class="modal-input" id="ed_releaseStatus"><option value="UPCOMING">Upcoming</option><option value="RELEASED">Released</option></select><p class="admin-err" id="editMsg" role="alert"></p><button class="primary-btn full-btn" id="saveEdit">Save changes <span>→</span></button><button class="text-btn full-btn" id="deleteMovie">Delete movie</button></section></div>`);
  function adminRows(){const q=$("#adminSearch").value.trim().toLowerCase(),l=movies.filter(m=>!q||(m.title+" "+m.genre+" "+m.language).toLowerCase().includes(q));
    $("#adminList").innerHTML=l.length?l.map(m=>`<div class="admin-row"><div><b>${safeText(m.title)}</b><small>${safeText(m.genre)} · ₹${m.price} · ${movieStatus(m)==="UPCOMING"?"Upcoming":"Released"}${movieEdits[m.id]?" · edited":""}</small></div><div class="admin-actions"><button class="text-btn" data-move="${m.id}" data-next="${movieStatus(m)==="UPCOMING"?"RELEASED":"UPCOMING"}">${movieStatus(m)==="UPCOMING"?"Mark released":"Move to upcoming"}</button><button class="text-btn" data-edit="${m.id}">Edit</button><button class="text-btn admin-delete" data-delete="${m.id}">Delete</button></div></div>`).join(""):'<p class="muted">No movies match your search.</p>'}
  $("#adminBtn").onclick=()=>{$("#adminSearch").value="";adminRows();openModal("adminModal")};
  $("#adminSearch").oninput=adminRows;
  $("#adminList").onclick=e=>{const del=e.target.closest("[data-delete]");if(del){removeMovie(+del.dataset.delete);return}const move=e.target.closest("[data-move]");if(move){moveMovie(+move.dataset.move,move.dataset.next);return}const b=e.target.closest("[data-edit]");if(!b)return;const m=movies.find(x=>x.id===+b.dataset.edit);creatingMovie=false;editId=m.id;EDIT_FIELDS.forEach(k=>{$("#ed_"+k).value=k==="times"?m.times.join(", "):k==="releaseStatus"?(m.releaseStatus|| (movieStatus(m)==="UPCOMING"?"UPCOMING":"RELEASED")):(m[k]??"")});$("#editKicker").textContent="EDIT MOVIE";$("#editTitle").textContent=m.title;$("#saveEdit").innerHTML='Save changes <span>→</span>';$("#deleteMovie").classList.remove("hidden");$("#editMsg").textContent="";posterUploadMsg.textContent="";posterFile.value="";showPosterPreview(m.image||"");openModal("editModal")};
  $("#addMovieBtn").onclick=()=>{creatingMovie=true;editId=Math.max(1000,...origMovies.map(m=>m.id),...Object.keys(movieEdits).map(Number))+1;EDIT_FIELDS.forEach(k=>{$("#ed_"+k).value=k==="rating"?"UPCOMING":k==="duration"?"TBA":k==="price"?"180":k==="times"?"10:30 AM, 2:00 PM, 6:00 PM":k==="releaseStatus"?"UPCOMING":""});$("#editKicker").textContent="ADD MOVIE";$("#editTitle").textContent="Add a new movie";$("#saveEdit").innerHTML='Add movie <span>→</span>';$("#deleteMovie").classList.add("hidden");$("#editMsg").textContent="";posterUploadMsg.textContent="";posterFile.value="";showPosterPreview("");openModal("editModal")};
  async function moveMovie(id,status){const m=movies.find(x=>x.id===id);if(!m)return;try{const d={...Object.fromEntries(EDIT_FIELDS.filter(k=>k!=="releaseStatus").map(k=>[k,m[k]])),releaseStatus:status,custom:!!m.custom};if(API_BASE)await mmApi("POST","/api/admin/movies/"+id,d);movieEdits[id]={...(movieEdits[id]||{}),releaseStatus:status};if(!API_BASE)localStorage.setItem(EDIT_KEY,JSON.stringify(movieEdits));applyEdits();renderMovies();adminRows();toast(status==="RELEASED"?"Movie moved to Released movies":"Movie moved to Upcoming movies")}catch(e){toast(e.message)}}
  async function removeMovie(id){const m=movies.find(x=>x.id===id);if(!m||!confirm('Delete "'+m.title+'" from the movie catalogue?'))return;try{if(API_BASE)await mmApi("DELETE","/api/admin/movies/"+id);movieEdits[id]={...(movieEdits[id]||{}),deleted:true};if(!API_BASE)localStorage.setItem(EDIT_KEY,JSON.stringify(movieEdits));applyEdits();renderMovies();adminRows();toast("Movie deleted")}catch(e){toast(e.message)}}
  $("#deleteMovie").onclick=()=>removeMovie(editId);
  const posterFile=$("#posterFile"),posterPreview=$("#posterPreview"),posterPreviewEmpty=$("#posterPreviewEmpty"),posterUploadMsg=$("#posterUploadMsg");
  function showPosterPreview(src){if(src){posterPreview.src=src;posterPreview.classList.remove("hidden");posterPreviewEmpty.classList.add("hidden")}else{posterPreview.removeAttribute("src");posterPreview.classList.add("hidden");posterPreviewEmpty.classList.remove("hidden")}}
  $("#ed_image").addEventListener("input",()=>showPosterPreview($("#ed_image").value.trim()));
  posterFile.addEventListener("change",async()=>{
    const file=posterFile.files&&posterFile.files[0];
    posterUploadMsg.textContent="";
    if(!file)return;
    const allowed=["image/jpeg","image/png","image/webp"];
    if(!allowed.includes(file.type)){posterUploadMsg.textContent="Choose a JPG, PNG or WebP image.";posterFile.value="";return}
    if(file.size>10*1024*1024){posterUploadMsg.textContent="Image must be 10 MB or smaller.";posterFile.value="";return}
    if(!API_BASE){posterUploadMsg.textContent="Poster upload requires the connected MovieMagic server.";posterFile.value="";return}
    if(!editId){posterUploadMsg.textContent="Open a movie in the editor before uploading its poster.";posterFile.value="";return}
    posterUploadMsg.textContent="Preparing secure upload…";
    try{
      const signed=await mmApi("POST","/api/admin/posters/upload-url",{movieId:editId,contentType:file.type});
      const uploaded=await fetch(signed.uploadUrl,{method:"PUT",headers:{"Content-Type":file.type},body:file});
      if(!uploaded.ok)throw new Error("Poster upload failed. Please try again.");
      $("#ed_image").value=signed.imageUrl;
      showPosterPreview(signed.imageUrl);
      posterUploadMsg.textContent="Poster uploaded. Click Save changes to apply it to the movie.";
      posterFile.value="";
    }catch(e){posterUploadMsg.textContent=e.message||"Poster upload failed."}
  });
  document.querySelectorAll("[data-aclose]").forEach(b=>b.onclick=()=>closeModal(b.dataset.aclose));
  $("#saveEdit").onclick=async()=>{const g=k=>$("#ed_"+k).value.trim(),times=g("times").split(",").map(t=>t.trim().toUpperCase().replace(/\s+/g," ")).filter(Boolean);
    const d={title:g("title"),genre:g("genre"),language:g("language"),duration:g("duration"),rating:g("rating"),price:Number(g("price")),tag:g("tag"),image:g("image"),times,releaseStatus:g("releaseStatus"),custom:creatingMovie};
    const bad=d.title.length<2?"Enter a title.":(!d.genre||!d.language)?"Genre and language are required.":!(d.rating==="UPCOMING"||/^(10(\.0)?|\d(\.\d)?)$/.test(d.rating))?"Rating must look like 7.8, or UPCOMING.":!(d.duration==="TBA"||/^\d{1,2}h \d{2}m$/.test(d.duration))?"Duration must look like 2h 30m, or TBA.":(!Number.isInteger(d.price)||d.price<50||d.price>1000)?"Price must be a whole number from 50 to 1000.":(!times.length||times.length>8||!times.every(t=>/^\d{1,2}:\d{2} [AP]M$/.test(t)))?"Showtimes must look like 10:30 AM, 2:15 PM (up to 8).":(d.image&&!/^https:\/\//.test(d.image))?"Poster link must start with https://":"";
    if(bad){$("#editMsg").textContent=bad;return}
    try{
      const id=editId;
      if(API_BASE)await mmApi("POST","/api/admin/movies/"+id,d);
      movieEdits[id]={...d,...(creatingMovie?{custom:true}:{})};delete movieEdits[id].deleted;
      if(!API_BASE)localStorage.setItem(EDIT_KEY,JSON.stringify(movieEdits));
      applyEdits();renderMovies();adminRows();closeModal("editModal");toast(creatingMovie?"Movie added":"Movie updated");
    }catch(e){$("#editMsg").textContent=e.message}};

}

/* ===== Real-time showtimes, GPS location, nearby theatres ===== */
var activeDay=0,userPos=null,theatres=[];
var POPULAR_THEATRES=[
  {id:"pop-prasads-imax",name:"Prasads IMAX",city:"Hyderabad",dist:null},
  {id:"pop-amb-cinemas",name:"AMB Cinemas",city:"Gachibowli, Hyderabad",dist:null},
  {id:"pop-pvr-nexus",name:"PVR Nexus Mall",city:"Kukatpally, Hyderabad",dist:null},
  {id:"pop-inox-gvk",name:"INOX GVK One",city:"Banjara Hills, Hyderabad",dist:null},
  {id:"pop-asian-mukta",name:"Asian Mukta A2 Cinemas",city:"Hyderabad",dist:null},
  {id:"pop-sudarshan-35",name:"Sudarshan 35mm",city:"RTC X Roads, Hyderabad",dist:null},
  {id:"pop-sandhya-70",name:"Sandhya 70mm",city:"RTC X Roads, Hyderabad",dist:null},
  {id:"pop-pvr-orion",name:"PVR Orion Mall",city:"Bengaluru",dist:null},
  {id:"pop-sathyam",name:"Sathyam Cinemas",city:"Chennai",dist:null},
  {id:"pop-pvr-icon",name:"PVR ICON Phoenix",city:"Mumbai",dist:null}
];
var DEMO_THEATRE=POPULAR_THEATRES[0];
var activeTheatre=DEMO_THEATRE;
function activeTheatreId(){return activeTheatre.id}
function showDate(){const d=new Date();d.setDate(d.getDate()+activeDay);return d}
function minsOf(t){const m=/^(\d{1,2}):(\d{2}) ([AP])M$/i.exec(t);if(!m)return 0;let h=+m[1]%12;if(m[3].toUpperCase()==="P")h+=12;return h*60+ +m[2]}
function upcomingTimes(movie){const n=new Date(),now=n.getHours()*60+n.getMinutes();return movie.times.filter(t=>activeDay>0||minsOf(t)>now)}
$("#showtimeRow").insertAdjacentHTML("beforebegin",'<div class="theatre-box" id="theatreBox"></div><div class="day-row" id="dayRow"></div>');
function renderDays(){const f=n=>{const d=new Date();d.setDate(d.getDate()+n);return(n?"Tomorrow":"Today")+" · "+d.toLocaleDateString("en-IN",{day:"numeric",month:"short"})};$("#dayRow").innerHTML=[0,1].map(n=>`<button type="button" class="day-chip ${n===activeDay?"active":""}" data-day="${n}">${f(n)}</button>`).join("")}
function renderShowtimes(){const ts=upcomingTimes(activeMovie);if(!ts.includes(activeTime))activeTime=ts[0]||"";
  $("#showtimeRow").innerHTML=ts.length?ts.map(t=>`<button class="showtime ${t===activeTime?"active":""}" data-time="${safeText(t)}">${safeText(t)}</button>`).join(""):'<p class="muted no-shows">No more shows today. Tap Tomorrow to see the next shows.</p>'}
function renderTheatres(){const list=theatres.length?theatres:POPULAR_THEATRES;
  $("#theatreBox").innerHTML=`<div class="tb-head"><strong>Theatre</strong><button type="button" class="gps-btn" id="gpsBtn2">${userPos?"↻ Refresh location":"⌖ Find theatres near me"}</button></div><div class="theatre-list">${list.map(t=>`<button type="button" class="theatre-opt ${t.id===activeTheatre.id?"active":""}" data-th="${safeText(t.id)}"><b>${safeText(t.name)}</b><small>${t.dist!=null?t.dist.toFixed(1)+" km away":safeText(t.city||"Popular theatre")}</small></button>`).join("")}</div><p class="muted tb-note">${theatres.length?"Theatres come from OpenStreetMap. ":"Popular theatres shown. Tap Find theatres near me for cinemas in your area. "}Showtimes and seats are demo data, not these theatres’ real schedules.</p>`}
function bookingOpen(){return !$("#bookingModal").classList.contains("hidden")&&activeMovie}
function refreshAll(){selectedSeats.clear();renderShowtimes();renderSeats();updateSummary();refreshTaken()}
$("#dayRow").addEventListener("click",e=>{const b=e.target.closest("[data-day]");if(!b)return;activeDay=+b.dataset.day;renderDays();refreshAll()});
$("#theatreBox").addEventListener("click",e=>{if(e.target.closest("#gpsBtn2"))return detectLocation();const b=e.target.closest("[data-th]");if(!b)return;activeTheatre=(theatres.length?theatres:POPULAR_THEATRES).find(t=>t.id===b.dataset.th)||DEMO_THEATRE;renderTheatres();refreshAll()});
setInterval(()=>{if(!bookingOpen())return;const before=activeTime;renderShowtimes();if(activeTime!==before){selectedSeats.clear();renderSeats();updateSummary();toast("That show has started. Pick another time.")}},30000);
const km=(a,b,c,d)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
async function reverseCity(){try{const r=await fetch("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&lat="+userPos.lat+"&lon="+userPos.lon,{headers:{Accept:"application/json"}}),a=(await r.json()).address||{};return a.city||a.town||a.village||a.county||a.state_district||a.state||""}catch(e){return ""}}
async function loadTheatres(){const {lat,lon}=userPos;
  for(const rad of [10000,30000]){try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
    const r=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"data="+encodeURIComponent(`[out:json][timeout:20];(node["amenity"="cinema"](around:${rad},${lat},${lon});way["amenity"="cinema"](around:${rad},${lat},${lon}););out center 40;`)});clearTimeout(tm);
    if(!r.ok)throw 0;const list=((await r.json()).elements||[]).map(e=>{const la=e.lat??e.center?.lat,lo=e.lon??e.center?.lon;return{id:e.type[0]+e.id,name:(e.tags&&e.tags.name||"").trim(),dist:la==null?null:km(lat,lon,la,lo)}}).filter(t=>t.name&&t.dist!=null).sort((a,b)=>a.dist-b.dist).slice(0,8);
    if(list.length)return list}catch(e){return null}}
  return[]}
async function detectLocation(){
  if(!navigator.geolocation)return toast("GPS is not supported on this device.");
  if(!isSecureContext)return toast("GPS needs a secure (https) page.");
  toast("Finding your location…");
  navigator.geolocation.getCurrentPosition(async p=>{userPos={lat:p.coords.latitude,lon:p.coords.longitude};
    const [city,list]=await Promise.all([reverseCity(),loadTheatres()]);
    $("#locationInput").value=city||"Current location";
    if(list===null){toast("Location found, but theatres could not be loaded. Check your internet and try again.");if(bookingOpen())renderTheatres();return}
    theatres=list;activeTheatre=list[0]||POPULAR_THEATRES[0];
    toast(list.length?"Found "+list.length+" theatres near you":"No cinemas found within 30 km. Showing popular theatres instead.");
    if(bookingOpen()){renderTheatres();refreshAll()}},
    e=>toast(e.code===1?"Location permission denied. Allow it in your browser settings and try again.":"Could not get your location. Try again."),
    {enableHighAccuracy:true,timeout:12000,maximumAge:60000})}
$("#locationInput").insertAdjacentHTML("afterend",'<button type="button" class="gps-btn" id="gpsBtn" aria-label="Use my current location" title="Use my current location"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/></svg><span>Locate</span></button>');
$("#gpsBtn").onclick=detectLocation;
