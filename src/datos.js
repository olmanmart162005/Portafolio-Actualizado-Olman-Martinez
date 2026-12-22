export const API = 'https://br-crimson-sunset-bmxslr0s-api.compute.c-18.us-east-1.aws.neon.tech';
// [id, nombre, qué se entregó, filtros, descripción, enlace (vacío = sin enlace), imagen propia para el anillo (opcional)]
export const proyectos = [
  ['madrigales','Madrigales','Página web y sistema completo',['Páginas','Tiendas','Sistemas'],'El cliente arma su pedido en la página. La pastelería lo maneja con caja, inventario, calendario y reportes.','https://madrigales.vercel.app'],
  ['nani-cake','Nani Cake','Página web y sistema completo',['Páginas','Tiendas','Sistemas'],'Catálogo navideño con pedidos por WhatsApp y, por dentro, caja, productos, inventario y reportes.',''],
  ['ks-store','KS Store','Tienda en línea y panel de administración',['Páginas','Tiendas','Sistemas'],'Gorras y tenis con carrito a WhatsApp. El panel controla productos, inventario y pedidos.','https://ks-store-0606.vercel.app'],
  ['vive-y-canta','Vive y Canta','Página web y sistema completo',['Páginas','Sistemas'],'La página del coro para cotizar y su sistema de integrantes, finanzas y actividades.','https://viveycanta.com'],
  ['bufete-flores','Bufete Flores Martínez','Página web',['Páginas'],'Diez áreas legales explicadas en palabras sencillas y consultas que llegan escritas al WhatsApp.','https://bufete-flores-martinez.vercel.app'],
  ['deeremax','DeereMax','Sistema de gestión',['Sistemas'],'Control de empaque y rendimiento por productor, con entrada por huella.','https://deeremax.vercel.app','deeremax-login'],
  ['rega','Clínica Dental REGA','Sistema de gestión',['Sistemas'],'Expedientes, odontograma, agenda y caja para dos sucursales.','https://rega-eta.vercel.app'],
  ['elixpix','ELIXPIX','Página web y app',['Páginas','Sistemas'],'App gratuita para firmar hasta cien fotos a la vez desde el teléfono.','https://elixpix.vercel.app'],
  ['pollo-crispy','Pollo Crispy','Punto de venta',['Sistemas'],'Ventas y administración para varias sucursales.','https://pollocrispy.vercel.app'],
  ['bufete','Bufete Martínez Muñoz','Página web',['Páginas'],'Presencia en línea de una abogada: áreas de práctica, blog y consultas.','https://bufete-martinez-munoz.vercel.app'],
].map(([id,n,t,c,d,u,a = id]) => ({id,n,t,c,d,u,a}));
export const servicios = [
  ['Páginas web','Un sitio rápido y claro, que se ve bien en el teléfono y aparece en Google.'],
  ['Tiendas en línea','Catálogo, carrito y pedidos que te llegan ordenados al WhatsApp.'],
  ['Sistemas','Expedientes, inventario, caja y reportes hechos para tu forma de trabajar.'],
  ['Puntos de venta','Cobrá, controlá existencias y revisá cada sucursal en un mismo lugar.'],
  ['Apps instalables','Tu web en la pantalla de inicio, en iPhone y Android, sin pasar por la tienda.'],
];
