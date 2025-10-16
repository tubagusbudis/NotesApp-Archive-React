import React from "react";
import {Link} from "react-router-dom";

function NotFoundPage() {
  return (
    <section>
      <h2>404 - Not Found | Halaman Tidak Ditemukan.</h2>
      <p>Maaf halaman yang anda cari tidak ada.</p>
      <Link to="/">Kembali ke Beranda</Link>
    </section>
  );
}

export default NotFoundPage;