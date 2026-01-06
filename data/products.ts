export interface Product {
  id: string
  name: string
  description: string
  fullDescription: string
  category: string
  price: string
  rating: number
  image: string
  features: string[]
  pros: string[]
  cons: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro 16-inch M3 Max',
    description: 'The ultimate laptop for creative professionals with exceptional performance and stunning display.',
    fullDescription: `
      <p>The MacBook Pro 16-inch with M3 Max chip represents the pinnacle of Apple's laptop engineering. Designed specifically for creative professionals, this powerhouse delivers desktop-level performance in a portable form factor.</p>
      
      <h2>Performance</h2>
      <p>With up to 16-core CPU and 40-core GPU, the M3 Max handles the most demanding creative workflows effortlessly. Whether you're editing 8K video, rendering 3D models, or processing massive image files, this machine won't break a sweat.</p>
      
      <h2>Display</h2>
      <p>The 16.2-inch Liquid Retina XDR display features 3456 x 2234 resolution with ProMotion technology. With 1,000 nits sustained brightness and 1,600 nits peak brightness, it's perfect for color-accurate work in any lighting condition.</p>
      
      <h2>Battery Life</h2>
      <p>Despite its incredible performance, the M3 Max delivers up to 22 hours of battery life. You can work all day without worrying about finding a power outlet.</p>
      
      <h2>Connectivity</h2>
      <p>Three Thunderbolt 4 ports, HDMI, SD card slot, and MagSafe 3 charging provide all the connectivity you need. The 1080p FaceTime HD camera and six-speaker sound system ensure excellent video calls and media consumption.</p>
    `,
    category: 'Laptops',
    price: '$3,999',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop',
    features: [
      'M3 Max chip with up to 16-core CPU',
      '16.2-inch Liquid Retina XDR display',
      'Up to 128GB unified memory',
      'Up to 8TB SSD storage',
      '22-hour battery life',
      '1080p FaceTime HD camera',
    ],
    pros: [
      'Exceptional performance for creative work',
      'Stunning display quality',
      'Excellent battery life',
      'Premium build quality',
      'Great for video editing and 3D work',
    ],
    cons: [
      'Very expensive',
      'Limited upgradeability',
      'Heavy for frequent travel',
    ],
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise cancellation and exceptional sound quality for the ultimate listening experience.',
    fullDescription: `
      <p>The Sony WH-1000XM5 represents the latest evolution in premium wireless headphones, combining cutting-edge noise cancellation technology with audiophile-grade sound quality.</p>
      
      <h2>Noise Cancellation</h2>
      <p>Sony's industry-leading noise cancellation technology uses two processors and eight microphones to create the quietest listening experience available. Whether you're on a plane, train, or in a busy office, external noise simply disappears.</p>
      
      <h2>Sound Quality</h2>
      <p>With 30mm drivers and LDAC codec support, these headphones deliver rich, detailed sound across the entire frequency spectrum. The bass is punchy without being overwhelming, mids are clear and natural, and highs sparkle without harshness.</p>
      
      <h2>Battery Life</h2>
      <p>Enjoy up to 30 hours of playback with noise cancellation enabled, or 40 hours without. Quick charge provides 3 hours of playback from just 3 minutes of charging.</p>
      
      <h2>Comfort</h2>
      <p>The lightweight design and plush ear cushions ensure comfort during extended listening sessions. The headband distributes weight evenly, eliminating pressure points.</p>
    `,
    category: 'Audio',
    price: '$399',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
    features: [
      'Industry-leading noise cancellation',
      '30-hour battery life',
      'LDAC codec support',
      'Quick charge (3 min = 3 hours)',
      'Touch controls',
      'Voice assistant support',
    ],
    pros: [
      'Best-in-class noise cancellation',
      'Excellent sound quality',
      'Long battery life',
      'Comfortable for long sessions',
      'Great for travel',
    ],
    cons: [
      'Premium price point',
      'Not fully waterproof',
      'Case is somewhat bulky',
    ],
  },
  {
    id: '3',
    name: 'Dell XPS 17 Laptop',
    description: 'Powerful Windows laptop with stunning 17-inch display, perfect for content creators and professionals.',
    fullDescription: `
      <p>The Dell XPS 17 combines desktop-level performance with portability, making it an excellent choice for content creators who need power on the go.</p>
      
      <h2>Performance</h2>
      <p>Equipped with the latest Intel Core i9 processors and NVIDIA RTX graphics, the XPS 17 handles demanding creative applications with ease. From 4K video editing to 3D rendering, this machine delivers.</p>
      
      <h2>Display</h2>
      <p>The 17-inch 4K UHD+ display offers incredible detail and color accuracy. With 100% Adobe RGB coverage, it's perfect for professional photo and video work.</p>
      
      <h2>Design</h2>
      <p>Despite its large screen, the XPS 17 maintains a relatively compact footprint thanks to its InfinityEdge bezels. The premium build quality and attention to detail are immediately apparent.</p>
      
      <h2>Connectivity</h2>
      <p>Four Thunderbolt 4 ports, full-size SD card reader, and 3.5mm headphone jack provide all the connectivity professionals need. The optional 4G/5G connectivity keeps you connected anywhere.</p>
    `,
    category: 'Laptops',
    price: '$2,499',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop',
    features: [
      'Intel Core i9 processor',
      'NVIDIA RTX graphics',
      '17-inch 4K UHD+ display',
      'Up to 64GB RAM',
      'Up to 4TB SSD',
      'Thunderbolt 4 ports',
    ],
    pros: [
      'Excellent performance',
      'Large, high-quality display',
      'Good build quality',
      'Plenty of ports',
      'Great for video editing',
    ],
    cons: [
      'Heavy and large',
      'Battery life could be better',
      'Expensive',
    ],
  },
  {
    id: '4',
    name: 'Ring Alarm Pro Security System',
    description: 'Comprehensive DIY home security system with professional monitoring and smart home integration.',
    fullDescription: `
      <p>The Ring Alarm Pro is a complete home security solution that combines professional monitoring with smart home capabilities, all controlled through an intuitive mobile app.</p>
      
      <h2>Comprehensive Protection</h2>
      <p>The system includes door/window sensors, motion detectors, and a base station with built-in Wi-Fi backup. The Pro version adds local video storage and enhanced connectivity options.</p>
      
      <h2>Professional Monitoring</h2>
      <p>Optional 24/7 professional monitoring ensures that authorities are notified immediately in case of an emergency, even if you're not available to respond to alerts.</p>
      
      <h2>Smart Home Integration</h2>
      <p>Works seamlessly with Alexa and other smart home devices. You can control your security system with voice commands and integrate it with your existing smart home ecosystem.</p>
      
      <h2>Mobile App</h2>
      <p>The Ring app provides complete control from anywhere. Receive instant alerts, view live camera feeds, and manage your entire security system from your smartphone.</p>
    `,
    category: 'Smart Home',
    price: '$299',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800&h=600&fit=crop',
    features: [
      'DIY installation',
      'Professional monitoring available',
      'Mobile app control',
      'Alexa integration',
      'Local video storage (Pro)',
      'Wi-Fi backup',
    ],
    pros: [
      'Easy to install',
      'Affordable monitoring',
      'Great app experience',
      'Good smart home integration',
      'Expandable system',
    ],
    cons: [
      'Requires subscription for full features',
      'Some features need internet',
      'Limited camera options in base kit',
    ],
  },
  {
    id: '5',
    name: 'iPad Pro 12.9-inch M2',
    description: 'The most powerful iPad ever, perfect for creative professionals and power users.',
    fullDescription: `
      <p>The iPad Pro 12.9-inch with M2 chip blurs the line between tablet and laptop, offering incredible performance in a portable form factor.</p>
      
      <h2>M2 Performance</h2>
      <p>The same M2 chip that powers MacBooks delivers desktop-class performance in the iPad Pro. Whether you're editing 4K video, creating digital art, or running complex apps, the M2 handles it effortlessly.</p>
      
      <h2>Liquid Retina XDR Display</h2>
      <p>The 12.9-inch display features mini-LED technology with 1,000 nits full-screen brightness and 1,600 nits peak brightness. The ProMotion 120Hz refresh rate ensures buttery smooth interactions.</p>
      
      <h2>Apple Pencil Support</h2>
      <p>The second-generation Apple Pencil provides pixel-perfect precision for artists and note-takers. With virtually no latency, it feels natural and responsive.</p>
      
      <h2>Versatility</h2>
      <p>With the Magic Keyboard, the iPad Pro becomes a capable laptop replacement. The trackpad support and keyboard make it perfect for productivity tasks.</p>
    `,
    category: 'Tablets',
    price: '$1,099',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
    features: [
      'M2 chip',
      '12.9-inch Liquid Retina XDR display',
      'Apple Pencil support',
      'Magic Keyboard compatible',
      'Up to 2TB storage',
      '5G connectivity option',
    ],
    pros: [
      'Incredible performance',
      'Stunning display',
      'Great for creative work',
      'Versatile with accessories',
      'Long battery life',
    ],
    cons: [
      'Expensive with accessories',
      'iPadOS limitations',
      'Heavy for a tablet',
    ],
  },
]

