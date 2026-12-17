const LOOKS = [
  {
    id: 'kashmir',
    code: '01',
    shortLabel: 'Kashmir · Pheran',
    eyebrow: 'Look 01 · Kashmir',
    title: 'Kashmiri Pheran',
    image: 'assets/look-01.png',
    alt: 'Indian model wearing Kashmiri Embroidered Maroon Kurta, Taupe Relaxed Wool Trousers, and Handcrafted Tan Leather Mojari',
    products: [
      {
        id: 'kurta',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Embroidered Maroon Kurta',
        tag: 'Ethnic · Pin 1',
        name: 'Kashmiri Embroidered Maroon Kurta',
        price: 6499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#5C1E24"/>
            <path d="M18 9V17L20 19L22 17V9" stroke="#C9A882" stroke-width="1.3" fill="none"/>
          </svg>`
      },
      {
        id: 'trousers',
        pin: 2,
        coords: { top: '79%', left: '54%' },
        shortTooltip: 'Taupe Wool Trousers',
        tag: 'Bottoms · Pin 2',
        name: 'Taupe Relaxed Wool Trousers',
        price: 3499,
        sizes: ['28', '30', '32', '34'],
        defaultSize: '30',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M12 7H28L30 34H22L20 18L18 34H10L12 7Z" fill="#6F5E53"/>
          </svg>`
      },
      {
        id: 'mojari',
        pin: 3,
        coords: { top: '92%', left: '42%' },
        shortTooltip: 'Tan Leather Mojari',
        tag: 'Footwear · Pin 3',
        name: 'Handcrafted Tan Leather Mojari',
        price: 2999,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 25C8 21 12 22 16 23L28 22C32 22 35 25 33 28H8C6 28 5 27 6 25Z" fill="#8B5A3C"/>
          </svg>`
      }
    ]
  },
  {
    id: 'punjab',
    code: '02',
    shortLabel: 'Punjab · Kurta, Tehmat & Pagg',
    eyebrow: 'Look 02 · Punjab',
    title: 'Kurta, Tehmat & Pagg',
    image: 'assets/look-02.png',
    alt: 'Punjabi model wearing Ivory Embroidered Punjabi Kurta, Zari-Border Cotton Dhoti, and Patiala Tan Leather Jutti',
    products: [
      {
        id: 'punjab-kurta',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Ivory Punjabi Kurta',
        tag: 'Ethnic · Pin 1',
        name: 'Ivory Embroidered Punjabi Kurta',
        price: 4499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#EDE7D9" stroke="#C9B99B" stroke-width="1"/>
            <path d="M20 9V18" stroke="#B8A078" stroke-width="1.4"/>
          </svg>`
      },
      {
        id: 'punjab-dhoti',
        pin: 2,
        coords: { top: '76%', left: '53%' },
        shortTooltip: 'Zari-Border Cotton Dhoti',
        tag: 'Bottoms · Pin 2',
        name: 'Zari-Border Cotton Dhoti',
        price: 2999,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#E6DEC8" stroke="#B8A078" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'punjab-jutti',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Patiala Tan Jutti',
        tag: 'Footwear · Pin 3',
        name: 'Patiala Tan Leather Jutti',
        price: 2799,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 25C8 21 12 22 16 23L28 22C32 22 35 25 33 28H8C6 28 5 27 6 25Z" fill="#A0653A"/>
          </svg>`
      }
    ]
  },
  {
    id: 'rajasthan',
    code: '03',
    shortLabel: 'Rajasthan · Angarkha & Safa',
    eyebrow: 'Look 03 · Rajasthan',
    title: 'Angarkha & Safa',
    image: 'assets/look-03.png',
    alt: 'Rajasthani model wearing Bandhani Safa, Ivory Silk Angrakha Kurta, Gota-Border Dhoti, and Jodhpuri Tan Mojari',
    products: [
      {
        id: 'raj-angrakha',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Silk Angrakha Kurta',
        tag: 'Ethnic · Pin 1',
        name: 'Ivory Silk Angrakha Kurta',
        price: 7499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 12L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#EFE8D6" stroke="#BFA97A" stroke-width="1"/>
            <path d="M14 7L24 22V35" stroke="#BFA97A" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'raj-dhoti',
        pin: 2,
        coords: { top: '76%', left: '53%' },
        shortTooltip: 'Gota-Border Dhoti',
        tag: 'Bottoms · Pin 2',
        name: 'Gota-Border Rajasthani Dhoti',
        price: 3299,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#EAE2CE" stroke="#BFA97A" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'raj-mojari',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Jodhpuri Tan Mojari',
        tag: 'Footwear · Pin 3',
        name: 'Jodhpuri Tan Leather Mojari',
        price: 2899,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 25C8 21 12 22 16 23L28 22C32 22 35 25 33 28H8C6 28 5 27 6 25Z" fill="#9A5E36"/>
          </svg>`
      }
    ]
  },
  {
    id: 'gujarat',
    code: '04',
    shortLabel: 'Gujarat · Kediyu & Dhoti',
    eyebrow: 'Look 04 · Gujarat',
    title: 'Kediyu & Dhoti',
    image: 'assets/look-04.png',
    alt: 'Gujarati model wearing Red Bandhani Pagdi, Kutch Mirror-Work Crimson Kediyu, White Cotton Dhoti, and Tan Mojari',
    products: [
      {
        id: 'guj-kediyu',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Mirror-Work Kediyu',
        tag: 'Ethnic · Pin 1',
        name: 'Kutch Mirror-Work Crimson Kediyu',
        price: 6999,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 11L27 6L34 10L36 22L31 23L30 16L33 34H7L10 16L9 23L4 22L6 10L13 6Z" fill="#8C2626"/>
            <path d="M15 9L25 18M25 9L15 18" stroke="#E5C17B" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'guj-dhoti',
        pin: 2,
        coords: { top: '76%', left: '53%' },
        shortTooltip: 'White Cotton Dhoti',
        tag: 'Bottoms · Pin 2',
        name: 'Handloom White Cotton Dhoti',
        price: 2799,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#F2F0EB" stroke="#CCCCCC" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'guj-mojari',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Kutch Tan Mojari',
        tag: 'Footwear · Pin 3',
        name: 'Kutch Embroidered Tan Mojari',
        price: 2699,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 25C8 21 12 22 16 23L28 22C32 22 35 25 33 28H8C6 28 5 27 6 25Z" fill="#9E683B"/>
          </svg>`
      }
    ]
  },
  {
    id: 'maharashtra',
    code: '05',
    shortLabel: 'Maharashtra · Kurta, Dhotar & Pheta',
    eyebrow: 'Look 05 · Maharashtra',
    title: 'Kurta, Dhotar & Pheta',
    image: 'assets/look-05.png',
    alt: 'Maharashtrian model wearing Red Pheta, Ivory Silk Peshwai Kurta with Crimson Shela, Zari-Border Dhotar, and Kolhapuri Mojari',
    products: [
      {
        id: 'mh-kurta',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Peshwai Kurta & Shela',
        tag: 'Ethnic · Pin 1',
        name: 'Ivory Silk Peshwai Kurta & Shela',
        price: 8499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16L33 34H7L10 16L9 23L4 22L6 10L13 6Z" fill="#EFEAD8" stroke="#C5AE78" stroke-width="1"/>
            <path d="M12 8L18 33H14L10 10Z" fill="#9B1C24"/>
          </svg>`
      },
      {
        id: 'mh-dhotar',
        pin: 2,
        coords: { top: '79%', left: '52%' },
        shortTooltip: 'Silk Zari Dhotar',
        tag: 'Bottoms · Pin 2',
        name: 'Crimson Zari-Border Silk Dhotar',
        price: 3999,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#8C1820" stroke="#C5AE78" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'mh-mojari',
        pin: 3,
        coords: { top: '93%', left: '42%' },
        shortTooltip: 'Kolhapuri Mojari',
        tag: 'Footwear · Pin 3',
        name: 'Kolhapuri Brown Leather Mojari',
        price: 2799,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 25C8 21 12 22 16 23L28 22C32 22 35 25 33 28H8C6 28 5 27 6 25Z" fill="#633D29"/>
          </svg>`
      }
    ]
  },
  {
    id: 'telangana',
    code: '06',
    shortLabel: 'Telangana · Kurta, Pancha & Kanduva',
    eyebrow: 'Look 06 · Telangana',
    title: 'Kurta, Pancha & Kanduva',
    image: 'assets/look-06.png',
    alt: 'Telangana model wearing Ivory Cotton Kurta, Crimson Zari Silk Kanduva, White Pancha, and Tan Leather Chappals',
    products: [
      {
        id: 'ts-kurta',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Kurta & Silk Kanduva',
        tag: 'Traditional · Pin 1',
        name: 'Pochampally Cotton Kurta & Kanduva',
        price: 4999,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#F2EFE8" stroke="#D1C7B7" stroke-width="1"/>
            <path d="M23 7L28 33H24L20 9Z" fill="#A32024"/>
          </svg>`
      },
      {
        id: 'ts-pancha',
        pin: 2,
        coords: { top: '76%', left: '52%' },
        shortTooltip: 'Zari-Border Pancha',
        tag: 'Bottoms · Pin 2',
        name: 'Gadwal Zari-Border Cotton Pancha',
        price: 2699,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#F4F2ED" stroke="#A32024" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'ts-chappal',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Handcrafted Chappals',
        tag: 'Footwear · Pin 3',
        name: 'Handcrafted Tan Leather Chappals',
        price: 1999,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 26H34L32 29H8L6 26Z" fill="#7D4E2D"/>
            <path d="M12 22L22 26" stroke="#7D4E2D" stroke-width="2.2"/>
          </svg>`
      }
    ]
  },
  {
    id: 'andhra',
    code: '07',
    shortLabel: 'Andhra Pradesh',
    eyebrow: 'Look 07',
    title: 'Pancha & Silk Kanduva',
    image: 'assets/look-07.png?v=13',
    alt: 'Andhra Pradesh model wearing White Pagdi, Crisp White Shirt, Gold-Maroon Zari Silk Kanduva, Gold-Border Pancha, and Tan Leather Chappals',
    products: [
      {
        id: 'ap-kanduva',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Silk Kanduva & Shirt',
        tag: 'Traditional · Pin 1',
        name: 'Uppada Silk Kanduva & White Shirt',
        price: 5499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#FAFAFA" stroke="#D1C7B7" stroke-width="1"/>
            <path d="M23 7L28 33H24L20 9Z" fill="#9B1C24" stroke="#D4AF37" stroke-width="0.8"/>
          </svg>`
      },
      {
        id: 'ap-pancha',
        pin: 2,
        coords: { top: '76%', left: '52%' },
        shortTooltip: 'Gold-Border Pancha',
        tag: 'Bottoms · Pin 2',
        name: 'Venkatagiri Zari-Border Pancha',
        price: 2899,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#FAFAFA" stroke="#D4AF37" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'ap-chappal',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Tan Leather Chappals',
        tag: 'Footwear · Pin 3',
        name: 'Artisan Tan Leather Chappals',
        price: 1999,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 26H34L32 29H8L6 26Z" fill="#7D4E2D"/>
          </svg>`
      }
    ]
  },
  {
    id: 'karnataka',
    code: '08',
    shortLabel: 'Karnataka',
    eyebrow: 'Look 08',
    title: 'Jubba & Panche',
    image: 'assets/look-08.png?v=14',
    alt: 'Karnataka model wearing Mysore Gold-Border Peta, Ivory Cotton Jubba & Shawl, Mysore Silk Panche, and Kolhapuri Chappals',
    products: [
      {
        id: 'ka-jubba',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Ilkal Cotton Jubba',
        tag: 'Traditional · Pin 1',
        name: 'Handwoven Cotton Jubba & Shawl',
        price: 4299,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#F5F2EB" stroke="#C5AE78" stroke-width="1"/>
            <path d="M23 7L28 33H24L20 9Z" fill="#8C1D24" stroke="#D4AF37" stroke-width="0.7"/>
          </svg>`
      },
      {
        id: 'ka-panche',
        pin: 2,
        coords: { top: '76%', left: '52%' },
        shortTooltip: 'Mysore Silk Panche',
        tag: 'Bottoms · Pin 2',
        name: 'Mysore Zari-Border Panche',
        price: 3499,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#F5F2EB" stroke="#D4AF37" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'ka-chappal',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Kolhapuri Chappals',
        tag: 'Footwear · Pin 3',
        name: 'Classic Tan Leather Chappals',
        price: 1899,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 26H34L32 29H8L6 26Z" fill="#7D4E2D"/>
          </svg>`
      }
    ]
  },
  {
    id: 'kerala',
    code: '09',
    shortLabel: 'Kerala',
    eyebrow: 'Look 09',
    title: 'Mundu & Kasavu',
    image: 'assets/look-09.png?v=16',
    alt: 'Kerala model wearing Cream Kasavu Shirt & Melmundu, Gold-Border Kasavu Mundu, and Malabar Tan Leather Sandals',
    products: [
      {
        id: 'kl-shirt',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Kasavu Shirt & Melmundu',
        tag: 'Traditional · Pin 1',
        name: 'Balaramapuram Kasavu Shirt & Melmundu',
        price: 4499,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#FAF7EE" stroke="#D4AF37" stroke-width="1"/>
          </svg>`
      },
      {
        id: 'kl-mundu',
        pin: 2,
        coords: { top: '76%', left: '52%' },
        shortTooltip: 'Gold Kasavu Mundu',
        tag: 'Bottoms · Pin 2',
        name: 'Handloom Double Kasavu Mundu',
        price: 2599,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#FAF7EE" stroke="#D4AF37" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'kl-sandal',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Malabar Leather Sandals',
        tag: 'Footwear · Pin 3',
        name: 'Malabar Tan Leather Sandals',
        price: 1999,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 26H34L32 29H8L6 26Z" fill="#7D4E2D"/>
          </svg>`
      }
    ]
  },
  {
    id: 'tamilnadu',
    code: '10',
    shortLabel: 'Tamil Nadu',
    eyebrow: 'Look 10',
    title: 'Veshti & Angavastram',
    image: 'assets/look-10.png?v=17',
    alt: 'Tamil Nadu model wearing Kanchipuram Silk Angavastram & Shirt, Pure Silk Zari-Border Veshti, and Madras Tan Leather Sandals',
    products: [
      {
        id: 'tn-angavastram',
        pin: 1,
        coords: { top: '38%', left: '50%' },
        shortTooltip: 'Silk Angavastram & Shirt',
        tag: 'Traditional · Pin 1',
        name: 'Kanchipuram Silk Angavastram Set',
        price: 5999,
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M13 6L20 9L27 6L34 10L36 22L31 23L30 16V35H10V16L9 23L4 22L6 10L13 6Z" fill="#FAF7EE" stroke="#D4AF37" stroke-width="1"/>
            <path d="M23 7L28 33H24L20 9Z" fill="#EFE4C4" stroke="#D4AF37" stroke-width="0.7"/>
          </svg>`
      },
      {
        id: 'tn-veshti',
        pin: 2,
        coords: { top: '76%', left: '52%' },
        shortTooltip: 'Kanchipuram Silk Veshti',
        tag: 'Bottoms · Pin 2',
        name: 'Pure Silk Zari-Border Veshti',
        price: 3499,
        sizes: ['Free', '30', '32', '34'],
        defaultSize: 'Free',
        thumbIcon: `
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M11 7H29L30 33L21 31L18 34L10 32L11 7Z" fill="#FAF7EE" stroke="#D4AF37" stroke-width="1.2"/>
          </svg>`
      },
      {
        id: 'tn-sandal',
        pin: 3,
        coords: { top: '93%', left: '41%' },
        shortTooltip: 'Madras Leather Sandals',
        tag: 'Footwear · Pin 3',
        name: 'Madras Tan Leather Sandals',
        price: 1999,
        sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
        defaultSize: 'UK 8',
        thumbIcon: `
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M6 26H34L32 29H8L6 26Z" fill="#7D4E2D"/>
          </svg>`
      }
    ]
  }
];

const ALL_PRODUCTS = LOOKS.flatMap((look) => look.products);

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);

const state = {
  isWomen: false,
  lookIndex: 0,
  isFocused: false,
  expandedId: null,
  selectedSizes: Object.fromEntries(ALL_PRODUCTS.map((p) => [p.id, p.defaultSize])),
  bag: []
};

const els = {
  homeView: document.getElementById('homeView'),
  heritageJourney: document.getElementById('heritageJourney'),
  journeyScenes: document.getElementById('journeyScenes'),
  journeyProgress: document.getElementById('journeyProgress'),
  journeyCounter: document.getElementById('journeyCounter'),
  journeyFill: document.getElementById('journeyFill'),
  lookbookLayout: document.getElementById('lookbookLayout'),
  exploreCollectionBtn: document.getElementById('exploreCollectionBtn'),
  lookStage: document.getElementById('lookStage'),
  stageHeading: document.getElementById('stageHeading'),
  stageFocusHeading: document.getElementById('stageFocusHeading'),
  focusEyebrow: document.getElementById('focusEyebrow'),
  focusTitle: document.getElementById('focusTitle'),
  runwayStage: document.getElementById('runwayStage'),
  womenPlaceholder: document.getElementById('womenPlaceholder'),
  placeholderEyebrow: document.getElementById('placeholderEyebrow'),
  placeholderTitle: document.getElementById('placeholderTitle'),
  placeholderDesc: document.getElementById('placeholderDesc'),
  backToMenBtn: document.getElementById('backToMenBtn'),
  runwayNav: document.getElementById('runwayNav'),
  mobileLookName: document.getElementById('mobileLookName'),
  mobileLookCounter: document.getElementById('mobileLookCounter'),
  lookProgress: document.getElementById('lookProgress'),
  prevLookBtn: document.getElementById('prevLookBtn'),
  nextLookBtn: document.getElementById('nextLookBtn'),
  stageHint: document.getElementById('stageHint'),
  closeFocusBtn: document.getElementById('closeFocusBtn'),
  modelFrame: document.getElementById('modelFrame'),
  modelImage: document.getElementById('modelImage'),
  hotspotLayer: document.getElementById('hotspotLayer'),
  flankLeft: document.getElementById('flankLeft'),
  flankRight: document.getElementById('flankRight'),
  flankLeftFar: document.getElementById('flankLeftFar'),
  flankRightFar: document.getElementById('flankRightFar'),
  productList: document.getElementById('productList'),
  lookSubtotal: document.getElementById('lookSubtotal'),
  addFullLookBtn: document.getElementById('addFullLookBtn'),
  bagTrigger: document.getElementById('bagTrigger'),
  bagCount: document.getElementById('bagCount'),
  drawerCount: document.getElementById('drawerCount'),
  bagDrawer: document.getElementById('bagDrawer'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),
  bagItemsContainer: document.getElementById('bagItemsContainer'),
  bagTotal: document.getElementById('bagTotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  searchInput: document.getElementById('searchInput'),
  accountBtn: document.getElementById('accountBtn'),
  orderSuccessModal: document.getElementById('orderSuccessModal'),
  orderSuccessId: document.getElementById('orderSuccessId'),
  orderSuccessSummary: document.getElementById('orderSuccessSummary'),
  orderContinueBtn: document.getElementById('orderContinueBtn'),
  orderHomeBtn: document.getElementById('orderHomeBtn'),
  toast: document.getElementById('toast')
};

const currentLook = () => LOOKS[state.lookIndex];

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => els.toast.classList.add('hidden'), 2400);
}

function setLookIndex(nextIndex) {
  const count = LOOKS.length;
  state.lookIndex = ((nextIndex % count) + count) % count;
  state.expandedId = null;
  renderLookStage();
  renderProducts(els.searchInput.value);
}

function renderLookStage() {
  const count = LOOKS.length;
  const look = currentLook();
  const prevLook = LOOKS[(state.lookIndex - 1 + count) % count];
  const nextLook = LOOKS[(state.lookIndex + 1) % count];
  const prevFarLook = LOOKS[(state.lookIndex - 2 + count) % count];
  const nextFarLook = LOOKS[(state.lookIndex + 2) % count];

  els.modelImage.src = look.image;
  els.modelImage.alt = look.alt;
  els.focusEyebrow.textContent = look.eyebrow;
  els.focusTitle.textContent = look.title;
  if (els.mobileLookName) els.mobileLookName.textContent = look.title;
  if (els.mobileLookCounter) els.mobileLookCounter.textContent = `${look.code} / ${String(count).padStart(2, '0')}`;

  els.flankLeft.querySelector('img').src = prevLook.image;
  els.flankRight.querySelector('img').src = nextLook.image;
  els.flankLeftFar.querySelector('img').src = prevFarLook.image;
  els.flankRightFar.querySelector('img').src = nextFarLook.image;

  els.hotspotLayer.innerHTML = look.products
    .map(
      (p) => `
      <button
        class="hotspot-pin ${state.expandedId === p.id ? 'active' : ''}"
        data-product-id="${p.id}"
        style="top: ${p.coords.top}; left: ${p.coords.left};"
        aria-label="Pin ${p.pin}: ${p.name}"
      >
        <span class="pin-num">${p.pin}</span>
        <span class="pin-tooltip">${p.shortTooltip} · ${formatINR(p.price)}</span>
      </button>`
    )
    .join('');

  els.lookProgress.innerHTML = LOOKS.map(
    (item, idx) => `
      <button class="progress-step ${idx === state.lookIndex ? 'active' : ''}" data-look="${idx}">
        <span class="bar"></span>
        <span class="label">${idx === state.lookIndex ? `${item.code} ${item.shortLabel}` : item.code}</span>
      </button>`
  ).join('');
}

function setFocusMode(focused, productId = null) {
  state.isFocused = focused;
  els.lookStage.classList.toggle('is-focused', focused);
  els.stageHeading.classList.toggle('hidden', focused);
  els.stageFocusHeading.classList.toggle('hidden', !focused);
  els.closeFocusBtn.classList.toggle('hidden', !focused);
  els.runwayNav.classList.toggle('hidden', focused);
  els.stageHint.classList.toggle('hidden', !focused);

  if (productId) {
    state.expandedId = productId;
  } else if (!focused) {
    state.expandedId = null;
  }
  syncPins();
  renderProducts(els.searchInput.value);
}

function syncPins() {
  document.querySelectorAll('.hotspot-pin').forEach((pin) => {
    pin.classList.toggle('active', pin.dataset.productId === state.expandedId);
  });
}

function isProductInBag(productId) {
  return state.bag.some((item) => item.id === productId);
}

function addItemToBag(product) {
  const size = state.selectedSizes[product.id] || product.defaultSize;
  const existing = state.bag.find((item) => item.id === product.id && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size,
      qty: 1
    });
  }
}

function addToBag(productId) {
  const product = currentLook().products.find((p) => p.id === productId);
  if (!product) return;
  addItemToBag(product);
  renderProducts(els.searchInput.value);
  renderBag();
  showToast(`Added ${product.name} (${state.selectedSizes[productId]}) to bag`);
}

function addFullLookToBag() {
  currentLook().products.forEach(addItemToBag);
  renderProducts(els.searchInput.value);
  renderBag();
  openDrawer();
  showToast(`${currentLook().eyebrow} added to bag`);
}

function renderProducts(filterText = '') {
  if (state.isWomen) {
    els.lookSubtotal.textContent = '—';
    els.addFullLookBtn.disabled = true;
    els.productList.innerHTML = [1, 2, 3]
      .map(
        () => `
        <article class="product-card is-skeleton" aria-hidden="true">
          <div class="product-summary">
            <div class="product-thumb"></div>
            <div class="product-meta"></div>
          </div>
        </article>`
      )
      .join('');
    return;
  }

  els.addFullLookBtn.disabled = false;
  const query = filterText.trim().toLowerCase();
  const products = currentLook().products;
  const filtered = products.filter(
    (p) => p.name.toLowerCase().includes(query) || p.tag.toLowerCase().includes(query)
  );

  els.productList.innerHTML = filtered
    .map((product) => {
      const expanded = state.expandedId === product.id;
      const inBag = isProductInBag(product.id);
      const selectedSize = state.selectedSizes[product.id];

      return `
        <article class="product-card ${expanded ? 'expanded' : ''}" data-id="${product.id}">
          <div class="product-summary" data-action="toggle" data-id="${product.id}">
            <div class="product-thumb">${product.thumbIcon}</div>
            <div class="product-meta">
              <span class="product-tag">${product.tag}</span>
              <h3>${product.name}</h3>
              <p class="product-price">${formatINR(product.price)}</p>
            </div>
            <button
              class="product-status-btn ${inBag ? 'added' : ''}"
              data-action="quick-toggle"
              data-id="${product.id}"
              aria-label="${inBag ? 'Added to bag' : 'Select size'}"
              title="${inBag ? 'In bag' : 'Select size'}"
            >
              ${inBag ? '✓' : '+'}
            </button>
          </div>
          <div class="product-details">
            <span class="size-label">Select Size (${selectedSize})</span>
            <div class="size-grid">
              ${product.sizes
          .map(
            (size) => `
                <button
                  class="size-pill ${size === selectedSize ? 'selected' : ''}"
                  data-action="select-size"
                  data-id="${product.id}"
                  data-size="${size}"
                >
                  ${size}
                </button>`
          )
          .join('')}
            </div>
            <button class="add-item-btn" data-action="add-item" data-id="${product.id}">
              Add to bag · ${formatINR(product.price)}
            </button>
          </div>
        </article>`;
    })
    .join('');

  const subtotal = products.reduce((sum, p) => sum + p.price, 0);
  els.lookSubtotal.textContent = formatINR(subtotal);
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  els.bagCount.textContent = totalQty;
  els.drawerCount.textContent = totalQty;
  els.bagTotal.textContent = formatINR(totalAmount);
  els.checkoutBtn.disabled = state.bag.length === 0;

  if (state.bag.length === 0) {
    els.bagItemsContainer.innerHTML =
      '<p class="empty-bag">Your bag is empty. Select a piece or add the full look.</p>';
    return;
  }

  els.bagItemsContainer.innerHTML = state.bag
    .map(
      (item, index) => `
      <div class="bag-item">
        <div>
          <h4>${item.name}</h4>
          <p>Size: ${item.size} · Qty: ${item.qty}</p>
        </div>
        <div style="text-align: right;">
          <strong>${formatINR(item.price * item.qty)}</strong><br/>
          <button class="bag-remove" data-remove-index="${index}">Remove</button>
        </div>
      </div>`
    )
    .join('');
}

function openDrawer() {
  els.bagDrawer.classList.remove('hidden');
  els.drawerBackdrop.classList.remove('hidden');
}

function closeDrawer() {
  els.bagDrawer.classList.add('hidden');
  els.drawerBackdrop.classList.add('hidden');
}

// Event Listeners
els.modelFrame.addEventListener('click', (e) => {
  const pin = e.target.closest('.hotspot-pin');
  if (pin) {
    e.stopPropagation();
    setFocusMode(true, pin.dataset.productId);
    return;
  }
  if (!state.isFocused) {
    setFocusMode(true, currentLook().products[0].id);
  }
});

els.flankLeft.addEventListener('click', () => setLookIndex(state.lookIndex - 1));
els.flankRight.addEventListener('click', () => setLookIndex(state.lookIndex + 1));
els.prevLookBtn.addEventListener('click', () => setLookIndex(state.lookIndex - 1));
els.nextLookBtn.addEventListener('click', () => setLookIndex(state.lookIndex + 1));

// Smooth touch swipe on mobile runway
let touchStartX = 0;
els.runwayStage.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

els.runwayStage.addEventListener('touchend', (e) => {
  if (state.isFocused) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) {
    setLookIndex(state.lookIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

els.lookProgress.addEventListener('click', (e) => {
  const step = e.target.closest('[data-look]');
  if (!step) return;
  setLookIndex(Number(step.dataset.look));
});

els.closeFocusBtn.addEventListener('click', () => setFocusMode(false));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!els.bagDrawer.classList.contains('hidden')) closeDrawer();
    else if (state.isFocused) setFocusMode(false);
  }
});

els.productList.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;

  const { action, id, size } = actionEl.dataset;
  if (action === 'toggle' || action === 'quick-toggle') {
    state.expandedId = state.expandedId === id ? null : id;
    if (state.expandedId && !state.isFocused) {
      setFocusMode(true, state.expandedId);
    } else {
      syncPins();
      renderProducts(els.searchInput.value);
    }
  } else if (action === 'select-size') {
    state.selectedSizes[id] = size;
    renderProducts(els.searchInput.value);
  } else if (action === 'add-item') {
    addToBag(id);
  }
});

els.addFullLookBtn.addEventListener('click', addFullLookToBag);
els.bagTrigger.addEventListener('click', openDrawer);
els.closeDrawerBtn.addEventListener('click', closeDrawer);
els.drawerBackdrop.addEventListener('click', closeDrawer);

els.bagItemsContainer.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('[data-remove-index]');
  if (!removeBtn) return;
  const idx = Number(removeBtn.dataset.removeIndex);
  state.bag.splice(idx, 1);
  renderProducts(els.searchInput.value);
  renderBag();
});

els.checkoutBtn.addEventListener('click', () => {
  if (state.bag.length === 0) return;
  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const orderCode = `VST-${Math.floor(100000 + Math.random() * 900000)}`;

  if (els.orderSuccessId) els.orderSuccessId.textContent = `Order #${orderCode}`;
  if (els.orderSuccessSummary) {
    els.orderSuccessSummary.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} · ${formatINR(totalAmount)}`;
  }

  state.bag = [];
  renderBag();
  renderProducts(els.searchInput.value);
  closeDrawer();
  if (els.orderSuccessModal) els.orderSuccessModal.classList.remove('hidden');
});

if (els.orderContinueBtn) {
  els.orderContinueBtn.addEventListener('click', () => {
    els.orderSuccessModal.classList.add('hidden');
    setSection('men');
  });
}

if (els.orderHomeBtn) {
  els.orderHomeBtn.addEventListener('click', () => {
    els.orderSuccessModal.classList.add('hidden');
    setSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (els.accountBtn) {
  els.accountBtn.addEventListener('click', () => setSection('account'));
}

els.searchInput.addEventListener('input', (e) => {
  renderProducts(e.target.value);
});

function setSection(section) {
  document.querySelectorAll('.main-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === section);
  });

  const isHome = section === 'home';
  const isPlaceholder = section === 'women' || section === 'culture' || section === 'account';
  state.isWomen = isPlaceholder;

  els.homeView.classList.toggle('hidden', !isHome);
  els.lookbookLayout.classList.toggle('hidden', isHome);

  if (isHome) {
    setFocusMode(false);
    scheduleJourneyUpdate();
    return;
  }

  els.journeyProgress.classList.add('hidden');

  if (section === 'culture') {
    els.placeholderEyebrow.textContent = 'Indian Culture & Craft';
    els.placeholderTitle.textContent = 'Coming Soon..';
    els.placeholderDesc.textContent =
      'Stories of North → South handlooms, weaves & regional heritage are being curated.';
  } else if (section === 'women') {
    els.placeholderEyebrow.textContent = "Women's Heritage";
    els.placeholderTitle.textContent = 'Coming Soon..';
    els.placeholderDesc.textContent =
      "Traditional North → South women's styles are being curated.";
  } else if (section === 'account') {
    els.placeholderEyebrow.textContent = 'VASTRA Atelier Account';
    els.placeholderTitle.textContent = 'Coming Soon..';
    els.placeholderDesc.textContent =
      'Member profiles, saved looks & order tracking are arriving shortly.';
  }

  els.runwayStage.classList.toggle('hidden', isPlaceholder);
  els.womenPlaceholder.classList.toggle('hidden', !isPlaceholder);
  els.runwayNav.classList.toggle('hidden', isPlaceholder || state.isFocused);

  if (isPlaceholder) {
    setFocusMode(false);
    els.runwayNav.classList.add('hidden');
    renderProducts();
  } else if (section === 'men') {
    setFocusMode(false);
    renderProducts(els.searchInput.value);
  }
}

// Navigation Links
document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    setSection(link.dataset.nav);
  });
});

els.exploreCollectionBtn.addEventListener('click', () => setSection('men'));
els.backToMenBtn.addEventListener('click', () => setSection('men'));

// =========================================================
// 10-Region Scroll Storytelling Journey (#heritageJourney)
// =========================================================
const JOURNEY_META = {
  kashmir: {
    region: 'Kashmir',
    state: 'Jammu & Kashmir · North India',
    desc: 'Rooted in timeless traditions, the Pheran is a symbol of Kashmiri culture, known for its graceful silhouette, intricate embroidery and exceptional craftsmanship.'
  },
  punjab: {
    region: 'Punjab',
    state: 'Punjab · North India',
    desc: 'Rooted in the vibrant spirit of Amritsar and the Golden Temple, the ivory embroidered Kurta, zari-border Tehmat, and royal Pagg embody timeless Punjabi grace and craftsmanship.'
  },
  rajasthan: {
    region: 'Rajasthan',
    state: 'Rajasthan · West India',
    desc: 'Magnificent Rajasthani royal palace domes and sandstone forts echo the silk angrakha, bandhani safa, and gota-border dhoti.'
  },
  gujarat: {
    region: 'Gujarat',
    state: 'Gujarat · West India',
    desc: 'Set against the coastal grandeur of Somnath Temple, the mirror-work crimson kediyu and handloom cotton dhoti celebrate Gujarat’s vibrant festive craft.'
  },
  maharashtra: {
    region: 'Maharashtra',
    state: 'Maharashtra · West India',
    desc: 'Framed by Mumbai’s iconic Gateway of India and Maratha heritage, the ivory Peshwai kurta, crimson shela, zari dhotar, and pheta reflect regal elegance.'
  },
  telangana: {
    region: 'Telangana',
    state: 'Telangana · Deccan',
    desc: 'Historic Deccan arches and minarets anchor the crisp cotton kurta, gold-bordered silk kanduva, and handloom pancha.'
  },
  andhra: {
    region: 'Andhra Pradesh',
    state: 'Andhra Pradesh · South India',
    desc: 'Traditional Andhra pillared mandapas and temple eaves illuminate the Uppada silk kanduva, white shirt, and zari-border pancha.'
  },
  karnataka: {
    region: 'Karnataka',
    state: 'Karnataka · South India',
    desc: 'Mysore Palace-inspired royal domes and colonnades frame the handwoven jubba, Mysore silk panche, and gold-bordered peta.'
  },
  kerala: {
    region: 'Kerala',
    state: 'Kerala · South India',
    desc: 'Traditional Kerala Nalukettu sloping roofs and timber verandas reflect the serene double kasavu mundu and melmundu.'
  },
  tamilnadu: {
    region: 'Tamil Nadu',
    state: 'Tamil Nadu · South India',
    desc: 'Traditional Chettinad verandas and Dravidian gopuram silhouettes celebrate the Kanchipuram silk veshti and angavastram.'
  }
};

function getRegionalArchSvg(id) {
  const palette = `
    <defs>
      <linearGradient id="arch-${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#D7AF6E" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#9E6E3B" stop-opacity="0.88"/>
      </linearGradient>
    </defs>`;

  const shapes = {
    kashmir: `
      <rect x="70" y="150" width="380" height="140" fill="url(#arch-${id})"/>
      <polygon points="45,150 260,82 475,150" fill="#8C582B"/>
      <polygon points="105,112 260,55 415,112" fill="#B58449"/>
      <rect x="256" y="22" width="8" height="36" fill="#8C582B"/>
      <g fill="#FAF6EC">${[110, 175, 240, 305, 370].map((x) => `<rect x="${x}" y="176" width="36" height="62" rx="3"/>`).join('')}</g>`,
    punjab: `
      <rect x="55" y="120" width="410" height="170" fill="url(#arch-${id})"/>
      <path d="M125 120 Q160 68 195 120 M325 120 Q360 68 395 120 M215 120 Q260 52 305 120" fill="#C49452"/>
      <g fill="#FAF6EC">${[90, 175, 260, 345].map((x) => `<path d="M${x} 290 V200 Q${x + 28} 165 ${x + 56} 200 V290 Z"/>`).join('')}</g>`,
    rajasthan: `
      <rect x="45" y="145" width="430" height="145" fill="url(#arch-${id})"/>
      <rect x="130" y="95" width="260" height="55" fill="#C89855"/>
      <path d="M215 95 Q260 32 305 95 Z M140 95 Q165 55 190 95 Z M330 95 Q355 55 380 95 Z" fill="#B07A3D"/>
      <g fill="#FAF6EC">${[75, 145, 215, 285, 355].map((x) => `<path d="M${x} 290 V205 Q${x + 26} 175 ${x + 52} 205 V290 Z"/>`).join('')}</g>`,
    gujarat: `
      <rect x="35" y="110" width="450" height="180" fill="url(#arch-${id})" opacity="0.5"/>
      <rect x="75" y="145" width="370" height="145" fill="url(#arch-${id})" opacity="0.72"/>
      <rect x="125" y="182" width="270" height="108" fill="#8E5C2E"/>
      <g fill="#FAF6EC">${[150, 210, 270, 330].map((x) => `<rect x="${x}" y="205" width="26" height="52" rx="13"/>`).join('')}</g>`,
    maharashtra: `
      <rect x="50" y="135" width="420" height="155" fill="url(#arch-${id})"/>
      <rect x="50" y="115" width="70" height="175" fill="#8D582A"/>
      <rect x="400" y="115" width="70" height="175" fill="#8D582A"/>
      <path d="M205 290 V185 Q260 135 315 185 V290 Z" fill="#FAF6EC"/>
      <g fill="#FAF6EC">${[138, 352].map((x) => `<rect x="${x}" y="175" width="28" height="44" rx="14"/>`).join('')}</g>`,
    telangana: `
      <rect x="120" y="120" width="280" height="170" fill="url(#arch-${id})"/>
      <rect x="98" y="62" width="28" height="228" fill="#A8743B"/>
      <rect x="394" y="62" width="28" height="228" fill="#A8743B"/>
      <path d="M94 62 Q112 36 130 62 Z M390 62 Q408 36 426 62 Z" fill="#8A5728"/>
      <path d="M195 290 V185 Q260 130 325 185 V290 Z" fill="#FAF6EC"/>`,
    andhra: `
      <rect x="65" y="148" width="390" height="142" fill="url(#arch-${id})"/>
      <polygon points="150,148 260,58 370,148" fill="#B58245"/>
      <rect x="175" y="102" width="170" height="22" fill="#9A6633"/>
      <g fill="#FAF6EC">${[95, 165, 235, 305, 375].map((x) => `<rect x="${x}" y="172" width="32" height="118"/>`).join('')}</g>`,
    karnataka: `
      <rect x="45" y="140" width="430" height="150" fill="url(#arch-${id})"/>
      <rect x="145" y="95" width="230" height="48" fill="#C99855"/>
      <path d="M210 95 Q260 28 310 95 Z M70 140 Q100 90 130 140 Z M390 140 Q420 90 450 140 Z" fill="#A9743A"/>
      <g fill="#FAF6EC">${[75, 135, 195, 255, 315, 375].map((x) => `<path d="M${x} 290 V202 Q${x + 22} 174 ${x + 44} 202 V290 Z"/>`).join('')}</g>`,
    kerala: `
      <rect x="75" y="165" width="370" height="125" fill="url(#arch-${id})"/>
      <polygon points="35,165 260,82 485,165" fill="#8C5226"/>
      <polygon points="120,126 260,64 400,126" fill="#A86B38"/>
      <g fill="#FAF6EC">${[110, 175, 240, 305, 370].map((x) => `<rect x="${x}" y="190" width="24" height="100"/>`).join('')}</g>`,
    tamilnadu: `
      <rect x="55" y="168" width="410" height="122" fill="url(#arch-${id})"/>
      <polygon points="170,168 205,52 315,52 350,168" fill="#9E6A36"/>
      <rect x="200" y="42" width="120" height="14" rx="4" fill="#C89752"/>
      <g fill="#FAF6EC">${[85, 145, 340, 400].map((x) => `<rect x="${x}" y="192" width="28" height="98"/>`).join('')}</g>`
  };

  return `<svg viewBox="0 0 520 290" xmlns="http://www.w3.org/2000/svg">${palette}${shapes[id] || shapes.kashmir}</svg>`;
}

const MAP_IMAGES = {
  kashmir: 'assets/map-01.png',
  punjab: 'assets/map-02.png',
  rajasthan: 'assets/map-03.png',
  gujarat: 'assets/map-04.png',
  maharashtra: 'assets/map-05.png',
  telangana: 'assets/map-06.png',
  andhra: 'assets/map-07.png',
  karnataka: 'assets/map-08.png',
  kerala: 'assets/map-09.png',
  tamilnadu: 'assets/map-10.png'
};

const ARCH_IMAGES = {
  kashmir: 'assets/arch-01.jpg',
  punjab: 'assets/arch-02.jpg',
  rajasthan: 'assets/arch-03.jpg',
  gujarat: 'assets/arch-04.jpg',
  maharashtra: 'assets/arch-05.jpg',
  telangana: 'assets/arch-06.jpg',
  andhra: 'assets/arch-07.jpg',
  karnataka: 'assets/arch-08.jpg',
  kerala: 'assets/arch-09.jpg',
  tamilnadu: 'assets/arch-10.jpg'
};

function getRegionalArchVisual(id, region) {
  if (ARCH_IMAGES[id]) {
    return `<img src="${ARCH_IMAGES[id]}?v=64" alt="${region} heritage architecture" class="journey-arch-img" loading="lazy" />`;
  }
  return getRegionalArchSvg(id);
}

function getExploreIconSvg(id) {
  const icons = {
    punjab: `<path d="M12 2.5v19M10.5 5l1.5-2.5L13.5 5M8.5 18.5h7"/><circle cx="12" cy="11.5" r="3.4"/><path d="M6.5 6.5c-2.2 3-2.2 7.5 0 10.5l2 1M17.5 6.5c2.2 3 2.2 7.5 0 10.5l-2 1"/>`,
    gujarat: `<path d="M12 2.5c1.8 2 1.8 5 0 7.5-1.8-2.5-1.8-5.5 0-7.5Zm0 11.5c1.8 2.5 1.8 5.5 0 7.5-1.8-2-1.8-5 0-7.5ZM2.5 12c2-1.8 5-1.8 7.5 0-2.5 1.8-5.5 1.8-7.5 0Zm11.5 0c2.5-1.8 5.5-1.8 7.5 0-2 1.8-5 1.8-7.5 0ZM6 6l3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/><circle cx="12" cy="12" r="2"/>`,
    maharashtra: `<path d="M12 4c2.4 3 2.8 6.5 0 9.5C9.2 10.5 9.6 7 12 4Zm-5.5 3.5c3 1.4 4.8 4 4.5 7-2.8-1-4.8-3.6-4.5-7Zm11 0c-3 1.4-4.8 4-4.5 7 2.8-1 4.8-3.6 4.5-7ZM5 15.5c2.4.8 4.8 1.5 7 1.5s4.6-.7 7-1.5c-1.8 2.8-4.4 4-7 4s-5.2-1.2-7-4Z"/>`,
    telangana: `<path d="M6 20V9h12v11M4 20h16M7 9V5l1.5-2L10 5v4m4 0V5l1.5-2L17 5v4m-7 11v-5a2 2 0 0 1 4 0v5"/>`,
    andhra: `<path d="M12 4c4.5 0 7 3.5 7 7.5 0 4.8-3.6 8.5-7 8.5-3.2 0-5.5-2.2-5.5-5 0-2.4 1.8-4.2 4-4.2 1.8 0 3 1.2 3 2.7 0 1.3-1 2.3-2.2 2.3"/>`,
    karnataka: `<path d="M4 17h16l-1.2-8-3.8 3.5L12 6l-3 6.5L5.2 9 4 17Zm1 3h14"/>`,
    kerala: `<path d="M12 20v-9m0 0c-2-3-5.5-4-8-2.5 2.5-.5 5.5.5 8 2.5Zm0 0c2-3 5.5-4 8-2.5-2.5-.5-5.5.5-8 2.5Zm0 0c-3-1-6 0-7.5 2.2 2.2-1 5-.8 7.5-2.2Zm0 0c3-1 6 0 7.5 2.2-2.2-1-5-.8-7.5-2.2Z"/>`,
    tamilnadu: `<path d="M12 3l3 5 5 3-5 3-3 5-3-5-5-3 5-3 3-5Z"/><circle cx="12" cy="11" r="2"/>`
  };
  const body = icons[id] || `<circle cx="12" cy="12" r="2.2"/><path d="M12 2c1.5 2.5 1.5 5.5 0 8-1.5-2.5-1.5-5.5 0-8Zm0 12c1.5 2.5 1.5 5.5 0 8-1.5-2.5-1.5-5.5 0-8ZM2 12c2.5-1.5 5.5-1.5 8 0-2.5 1.5-5.5 1.5-8 0Zm12 0c2.5-1.5 5.5-1.5 8 0-2.5 1.5-5.5 1.5-8 0Z"/>`;
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

let journeySceneEls = [];
let journeyRafPending = false;

function renderHeritageJourney() {
  if (!els.journeyScenes) return;

  els.journeyScenes.innerHTML = LOOKS.map((look, index) => {
    const isReversed = index % 2 === 1;
    const meta = JOURNEY_META[look.id] || {
      region: look.shortLabel,
      state: 'India',
      desc: look.title
    };

    const loadAttr = index === 0 ? 'eager' : 'lazy';
    const mapHtml = MAP_IMAGES[look.id]
      ? `<img src="${MAP_IMAGES[look.id]}?v=71" alt="" class="journey-model-map" aria-hidden="true" loading="${loadAttr}" decoding="async" />`
      : '';

    const archHtml = ARCH_IMAGES[look.id]
      ? `<div class="journey-arch-wrap"><img src="${ARCH_IMAGES[look.id]}?v=89" alt="${meta.region} heritage architecture" class="journey-arch-img" loading="${loadAttr}" decoding="async" /></div>`
      : '';

    return `
      <article class="journey-scene ${isReversed ? 'is-reversed' : ''} has-content" data-scene-index="${index}">
        <div class="journey-model-col">
          ${mapHtml}
          <div class="journey-model-stage">
            <img
              src="${look.image}?v=114"
              alt="${look.alt}"
              class="journey-model-img"
              loading="${loadAttr}"
              decoding="async"
            />
          </div>
        </div>
        <div class="journey-content-col ${archHtml ? '' : 'no-arch'}">
          ${archHtml}
          <div class="journey-text-block">
            <h2 class="journey-region">${meta.region}</h2>
            <p class="journey-state">${meta.state}</p>
            <h3 class="journey-subtitle">The Heritage of ${meta.region}</h3>
            <p class="journey-desc">${meta.desc}</p>
            <button class="journey-explore-box" type="button" data-journey-look="${index}" aria-label="Explore the complete look for ${meta.region}">
              <span class="journey-explore-icon" aria-hidden="true">
                ${getExploreIconSvg(look.id)}
              </span>
              <span class="journey-explore-text">EXPLORE THE COMPLETE LOOK</span>
              <span class="journey-explore-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>`;
  }).join('');

  journeySceneEls = Array.from(document.querySelectorAll('.journey-scene')).map((el, idx) => ({
    el,
    isReversed: idx % 2 === 1,
    modelCol: el.querySelector('.journey-model-col'),
    modelStage: el.querySelector('.journey-model-stage'),
    archWrap: el.querySelector('.journey-arch-wrap'),
    region: el.querySelector('.journey-region'),
    desc: el.querySelector('.journey-desc')
  }));

  scheduleJourneyUpdate();
}

els.journeyScenes.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-journey-look]');
  if (!btn) return;
  const idx = Number(btn.dataset.journeyLook);
  setSection('men');
  setLookIndex(idx);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateJourneyScroll() {
  journeyRafPending = false;
  if (els.journeyProgress) {
    els.journeyProgress.classList.add('hidden');
  }
  if (els.homeView.classList.contains('hidden') || journeySceneEls.length === 0) {
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vh = window.innerHeight || 800;

  journeySceneEls.forEach((scene) => {
    if (reducedMotion) return;

    const rect = scene.el.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const raw = (vh / 2 - center) / (vh * 0.88);
    const p = Math.max(-1, Math.min(1, raw));
    const absP = Math.abs(p);

    const settle = 0.55;
    const t = absP <= settle ? 0 : (absP - settle) / (1 - settle);
    const eased = t * t * (3 - 2 * t);
    const opacity = Math.max(0.25, 1 - eased * 0.75);

    const dir = scene.isReversed ? 1 : -1;
    const modelX = dir * eased * 92;
    scene.modelStage.style.transform = `translate3d(${modelX.toFixed(1)}px, 0, 0)`;
    scene.modelCol.style.opacity = opacity.toFixed(3);

    if (scene.archWrap) {
      const signedEased = p < 0 ? -eased : eased;
      scene.archWrap.style.transform = `translate3d(0, ${(signedEased * -24).toFixed(1)}px, 0)`;
      scene.archWrap.style.opacity = opacity.toFixed(3);
    }
    if (scene.region) {
      scene.region.style.transform = `translate3d(0, ${(eased * 18).toFixed(1)}px, 0)`;
      scene.region.style.opacity = opacity.toFixed(3);
    }
    if (scene.desc) {
      scene.desc.style.transform = `translate3d(0, ${(eased * 26).toFixed(1)}px, 0)`;
      scene.desc.style.opacity = Math.max(0.06, 1 - eased * 0.94).toFixed(3);
    }
  });
}

function scheduleJourneyUpdate() {
  if (journeyRafPending) return;
  journeyRafPending = true;
  requestAnimationFrame(updateJourneyScroll);
}

window.addEventListener('scroll', scheduleJourneyUpdate, { passive: true });
window.addEventListener('resize', scheduleJourneyUpdate, { passive: true });

// Initial Render
renderHeritageJourney();
renderLookStage();
renderProducts();
renderBag();
