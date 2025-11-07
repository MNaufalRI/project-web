import React from 'react';
import HeroSlider from '../components/HeroSlider';
import FeaturedProducts from '../components/FeaturedProducts';
import InfoSection from '../components/InfoSection';

export default function Home({ onAddToCart }) {
  
  return (
    <>
      {}
      <HeroSlider />
      
      {}
      <FeaturedProducts onAddToCart={onAddToCart} />

      {}
      <InfoSection
        layout="left"
        title="Tentang Kami"
        subtitle="Cerita Kami"
        description="Pelajari bagaimana toko kue kami dimulai dari mimpi sederhana menjadi kenyataan yang manis, didedikasikan untuk menciptakan kebahagiaan dalam setiap gigitan."
        buttonText="Lihat Cerita Kami"
        buttonLink="/about-us"
        imageUrl="\kue4.jpg"
        imageAlt="Interior toko kue"
        isParallax={false} 
      />

      {}
      <InfoSection
        layout="right"
        title="Kustom Kue"
        subtitle="Pesanan Khusus"
        description="Wujudkan kue impian Anda untuk ulang tahun, pernikahan, atau acara spesial lainnya. Staf berbakat kami siap mewujudkannya."
        buttonText="Pesan Sekarang"
        buttonLink="/custom-cake"
        imageUrl="\kue2.jpg"
        imageAlt="Kue kustom dengan bunga"
        isParallax={true} 
      />

      {}
      <InfoSection
        layout="center"
        title="Untuk Setiap Momen"
        subtitle="Occasions"
        description="Dari perayaan besar hingga hadiah kecil, temukan hidangan penutup yang sempurna untuk setiap momen berharga dalam hidup Anda."
        buttonText="Lihat Koleksi"
        buttonLink="/occasions"
        imageUrl="\kue5.jpg"
        imageAlt="Berbagai macam kue dan pastries"
        isParallax={true} 
      />
    </>
  );
}