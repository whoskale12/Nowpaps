"use client";

import Image from "next/image";
import Link from "next/link";

export default function ShopsPage() {
  return (
    <main>
      <section className="shops-box">
        <div className="shops-box__media">
          <Image className="shops-box__img" src="/images/shop/shop-nowpaps-warehouse.jpg" alt="The Nowpaps warehouse in Cibitung, Bekasi" fill />
          <div className="shops-box__overlay" aria-hidden="true"></div>
          <div className="shops-box__panel">
            <div className="shops-box__text">
              <h1 className="shops-box__title">Nowpaps Warehouse</h1>
              <p className="shops-box__address">Blk. P77 No.6, Wanasari, Kec. Cibitung, Kabupaten Bekasi, Jawa Barat 17520</p>
            </div>
            <Link className="cta" href="https://www.google.com/maps/search/?api=1&amp;query=NOWPAPS%20WAREHOUSE%2C%20Blk.%20P77%20No.6%2C%20Wanasari%2C%20Kec.%20Cibitung%2C%20Kabupaten%20Bekasi%2C%20Jawa%20Barat%2017520" target="_blank" rel="noreferrer"><span className="capsize">Visit Store</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
