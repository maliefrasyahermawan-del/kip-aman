/* Sumber data kursus. Di komputer sendiri (npm start, port 8765) situs memakai server.js dan PostgreSQL lokal.
   Di mana pun selain itu, situs memakai Supabase proyek kip-aman. Kunci anon memang dirancang publik:
   pengunjung hanya boleh MENAMBAH data (lihat db/schema.sql), tidak bisa membaca atau mengubah. */
(function () {
  var lokal = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && location.port === "8765";
  window.KIPDB = lokal ? { url: location.origin, key: "lokal" } : {
    url: "https://hllwsyilfwgoofqwrsfe.supabase.co",
    key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhsbHdzeWlsZndnb29mcXdyc2ZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNjA3NDAsImV4cCI6MjExMjgzNjc0MH0.k9vUeDLBsuCwc0rkWpvisZLvjxJ63DkWNlT8fR5y1CI"
  };
})();
