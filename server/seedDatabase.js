const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  // Procesadores
  {
    name: 'AMD Ryzen 9 7950X',
    category: 'procesadores',
    price: 699000,
    description: 'Procesador de alto rendimiento con 16 núcleos y 32 hilos, ideal para gaming y workstation.',
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400',
    brand: 'AMD',
    stock: 15,
    specifications: {
      'Núcleos': '16',
      'Hilos': '32',
      'Frecuencia Base': '4.5 GHz',
      'Frecuencia Boost': '5.7 GHz',
      'Socket': 'AM5',
      'TDP': '170W'
    }
  },
  {
    name: 'Intel Core i9-13900K',
    category: 'procesadores',
    price: 649000,
    description: 'Procesador Intel de 13va generación con arquitectura híbrida y overclocking desbloqueado.',
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=400',
    brand: 'Intel',
    stock: 20,
    specifications: {
      'Núcleos': '24 (8P+16E)',
      'Hilos': '32',
      'Frecuencia Base': '3.0 GHz',
      'Frecuencia Boost': '5.8 GHz',
      'Socket': 'LGA1700',
      'TDP': '125W'
    }
  },

  // Tarjetas Gráficas
  {
    name: 'NVIDIA RTX 4090',
    category: 'graficas',
    price: 2199000,
    description: 'La tarjeta gráfica más potente de NVIDIA para gaming 4K y ray tracing.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
    brand: 'NVIDIA',
    stock: 8,
    specifications: {
      'Memoria': '24GB GDDR6X',
      'CUDA Cores': '16384',
      'Base Clock': '2230 MHz',
      'Boost Clock': '2520 MHz',
      'TDP': '450W'
    }
  },
  {
    name: 'AMD Radeon RX 7900 XTX',
    category: 'graficas',
    price: 1449000,
    description: 'Tarjeta gráfica de alta gama de AMD con tecnología RDNA 3.',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400',
    brand: 'AMD',
    stock: 12,
    specifications: {
      'Memoria': '24GB GDDR6',
      'Stream Processors': '6144',
      'Game Clock': '2300 MHz',
      'Boost Clock': '2500 MHz',
      'TDP': '355W'
    }
  },

  // Motherboards
  {
    name: 'ASUS ROG Strix X670E-E Gaming',
    category: 'motherboards',
    price: 899000,
    description: 'Motherboard premium para procesadores AMD AM5 con todas las características gaming.',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400',
    brand: 'ASUS',
    stock: 10,
    specifications: {
      'Socket': 'AM5',
      'Chipset': 'X670E',
      'RAM Máxima': '128GB DDR5',
      'PCIe 5.0': 'Sí',
      'WiFi': 'WiFi 6E',
      'Ethernet': '2.5Gb'
    }
  },
  {
    name: 'MSI MPG Z790 Carbon WiFi',
    category: 'motherboards',
    price: 749000,
    description: 'Motherboard Z790 con soporte para Intel 13va gen y características premium.',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400',
    brand: 'MSI',
    stock: 15,
    specifications: {
      'Socket': 'LGA1700',
      'Chipset': 'Z790',
      'RAM Máxima': '128GB DDR5',
      'PCIe 5.0': 'Sí',
      'WiFi': 'WiFi 6E',
      'Ethernet': '2.5Gb'
    }
  },

  // RAM
  {
    name: 'Corsair Dominator Platinum RGB 32GB DDR5-5600',
    category: 'ram',
    price: 549000,
    description: 'Memoria RAM DDR5 de alta velocidad con iluminación RGB premium.',
    image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=400',
    brand: 'Corsair',
    stock: 25,
    specifications: {
      'Capacidad': '32GB (2x16GB)',
      'Tipo': 'DDR5',
      'Velocidad': '5600 MHz',
      'Latencia': 'CL36',
      'RGB': 'Sí'
    }
  },

  // Almacenamiento
  {
    name: 'Samsung 980 PRO 2TB NVMe SSD',
    category: 'almacenamiento',
    price: 399000,
    description: 'SSD NVMe PCIe 4.0 de alta velocidad para gaming y aplicaciones profesionales.',
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
    brand: 'Samsung',
    stock: 30,
    specifications: {
      'Capacidad': '2TB',
      'Interfaz': 'NVMe PCIe 4.0',
      'Lectura': '7000 MB/s',
      'Escritura': '6900 MB/s',
      'Factor de forma': 'M.2 2280'
    }
  },

  // Fuentes de Poder
  {
    name: 'Corsair RM1000x 1000W 80+ Gold',
    category: 'fuentes',
    price: 349000,
    description: 'Fuente de poder modular certificada 80+ Gold con 10 años de garantía.',
    image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400',
    brand: 'Corsair',
    stock: 18,
    specifications: {
      'Potencia': '1000W',
      'Certificación': '80+ Gold',
      'Modular': 'Completamente modular',
      'Garantía': '10 años',
      'Conectores PCIe': '8x'
    }
  },

  // Periféricos
  {
    name: 'Logitech G Pro X Superlight',
    category: 'perifericos',
    price: 189000,
    description: 'Mouse gaming inalámbrico ultraligero diseñado para esports profesionales.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
    brand: 'Logitech',
    stock: 40,
    specifications: {
      'Peso': '63g',
      'Sensor': 'HERO 25K',
      'DPI': '25,400',
      'Conectividad': 'Inalámbrico',
      'Batería': '70 horas'
    }
  },
  {
    name: 'Corsair K95 RGB Platinum XT',
    category: 'perifericos',
    price: 299000,
    description: 'Teclado mecánico gaming con switches Cherry MX y iluminación RGB por tecla.',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
    brand: 'Corsair',
    stock: 22,
    specifications: {
      'Switches': 'Cherry MX Speed',
      'Layout': 'Completo con numpad',
      'RGB': 'Por tecla',
      'Macros': '6 teclas dedicadas',
      'Conectividad': 'USB'
    }
  }
];

async function seedDatabase() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Limpiar productos existentes
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insertar productos de ejemplo
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
