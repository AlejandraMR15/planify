// Capitales de departamento y principales ciudades y municipios de Colombia
const RAW = [
  'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Cúcuta', 'Bucaramanga', 'Pereira', 'Santa Marta', 'Ibagué',
  'Manizales', 'Villavicencio', 'Pasto', 'Montería', 'Neiva', 'Armenia', 'Sincelejo', 'Valledupar', 'Popayán', 'Tunja',
  'Riohacha', 'Florencia', 'Yopal', 'Quibdó', 'San Andrés', 'Leticia', 'Mocoa', 'Arauca', 'Inírida', 'Mitú', 'Puerto Carreño',
  'San José del Guaviare', 'Soacha', 'Bello', 'Itagüí', 'Envigado', 'Sabaneta', 'La Estrella', 'Caldas', 'Copacabana',
  'Girardota', 'Rionegro', 'Marinilla', 'El Retiro', 'La Ceja', 'Guarne', 'Guatapé', 'El Peñol', 'Santa Fe de Antioquia',
  'Jardín', 'Jericó', 'Támesis', 'Apartadó', 'Turbo', 'Carepa', 'Chigorodó', 'Necoclí', 'Caucasia', 'Puerto Berrío',
  'Andes', 'Santa Rosa de Osos', 'Yarumal', 'Sonsón', 'Barbosa', 'Soledad', 'Malambo', 'Sabanalarga', 'Puerto Colombia',
  'Baranoa', 'Galapa', 'Santo Tomás', 'Magangué', 'Turbaco', 'Arjona', 'Mompox', 'El Carmen de Bolívar', 'Cartago', 'Palmira',
  'Buenaventura', 'Tuluá', 'Buga', 'Jamundí', 'Yumbo', 'Candelaria', 'Florida', 'Pradera', 'Sevilla', 'Caicedonia', 'Zarzal',
  'Roldanillo', 'La Unión', 'Dagua', 'Dosquebradas', 'Santa Rosa de Cabal', 'La Virginia', 'Chinchiná', 'Villamaría',
  'Riosucio', 'Salamina', 'Aguadas', 'Anserma', 'Calarcá', 'Montenegro', 'Quimbaya', 'La Tebaida', 'Circasia', 'Salento',
  'Filandia', 'Armero', 'Honda', 'Espinal', 'Melgar', 'Girardot', 'Líbano', 'Chaparral', 'Mariquita', 'Fusagasugá', 'Chía',
  'Zipaquirá', 'Facatativá', 'Mosquera', 'Madrid', 'Funza', 'Cajicá', 'Sopó', 'Tocancipá', 'Cota', 'La Calera', 'Tenjo',
  'Tabio', 'Girardot', 'Ubaté', 'Villeta', 'Anapoima', 'Tocaima', 'La Mesa', 'Silvania', 'Guaduas', 'Sesquilé', 'Guatavita',
  'Duitama', 'Sogamoso', 'Chiquinquirá', 'Paipa', 'Villa de Leyva', 'Monguí', 'Nobsa', 'Samacá', 'Barichara', 'San Gil',
  'Socorro', 'Girón', 'Floridablanca', 'Piedecuesta', 'Barrancabermeja', 'Málaga', 'Vélez', 'Zapatoca', 'Charalá',
  'Pamplona', 'Ocaña', 'Villa del Rosario', 'Los Patios', 'Tibú', 'Aguachica', 'Maicao', 'Uribia', 'Fonseca', 'San Juan del Cesar',
  'Cereté', 'Lorica', 'Sahagún', 'Montelíbano', 'Planeta Rica', 'Tierralta', 'Corozal', 'Sampués', 'Tolú', 'Coveñas',
  'Ciénaga', 'Fundación', 'Aracataca', 'Zona Bananera', 'Mompós', 'Pitalito', 'Garzón', 'La Plata', 'Campoalegre', 'Rivera',
  'Acacías', 'Granada', 'Puerto López', 'Puerto Gaitán', 'Restrepo', 'Cumaral', 'Aguazul', 'Tauramena', 'Paz de Ariporo',
  'Villanueva', 'Tumaco', 'Ipiales', 'Túquerres', 'Samaniego', 'La Cruz', 'Santander de Quilichao', 'Puerto Tejada', 'Silvia',
  'Guapi', 'Bahía Solano', 'Nuquí', 'Istmina', 'Tadó', 'Puerto Asís', 'Orito', 'Sibundoy', 'Villagarzón',
  'San Vicente del Caguán', 'Puerto Rico', 'Saravena', 'Tame', 'Providencia',
];

export const CITIES = [...new Set(RAW)].sort((a, b) => a.localeCompare(b, 'es'));
