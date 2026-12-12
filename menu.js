// =====================================================
//  MENÚ DE LA BARRITA DEL CLUB
//  Para cambiar un precio: editá el número (sin puntos).
//  Para sacar un producto: borrá su línea { ... },
//  Para agregar uno: copiá una línea y cambiá los datos.
// =====================================================

window.CONFIG = {
  nombre: "La Barrita del Club",
  whatsapp: "5491165403491",          // con 549 adelante, sin espacios
  whatsappVisible: "11 6540-3491",
  lugar: "Club de Campo El Moro",
  instagram: "barritadelclub",       // usuario, sin @
  pagos: ["Efectivo", "Transferencia", "Mercado Pago"],
  entregas: ["Delivery", "Take away", "Como en la barrita"]
};

window.MENU = [
  {
    id: "burgers", titulo: "Hamburguesas", nota: "Todas con papas fritas · pan de papa y blend de carne",
    variantes: [["Simple", 14000], ["Doble", 16000], ["Triple", 18000]],
    items: [
      { id: "clasica", nombre: "Clásica Club", desc: "Lechuga, tomate, jamón y queso.", img: "img/burger-clasica.jpg" },
      { id: "cheese", nombre: "Cheese Burger", desc: "Mucho cheddar.", img: "img/burger-cheese.jpg" },
      { id: "cheddarbacon", nombre: "Cheddar y Bacon", desc: "Cheddar y bacon.", img: "img/burger-cheddar-bacon.jpg" },
      { id: "big", nombre: "Big Club", desc: "Cheddar, lechuga, pepinillos y salsa club.", img: "img/burger-big.jpg" },
      { id: "tasty", nombre: "Tasty Club", desc: "Cheddar, tomate, lechuga y salsa club.", img: "img/burger-tasty.jpg" }
    ]
  },
  {
    id: "especiales", titulo: "Especiales", nota: "Las de la casa · todas con papas fritas",
    variantes: [["Simple", 16000], ["Doble", 18000], ["Triple", 20000]],
    items: [
      { id: "colapinto", nombre: "La Colapinto", desc: "Muzza, cheddar, pimientos asados y pepinos.", img: "img/esp-colapinto.jpg" },
      { id: "verstappen", nombre: "La Verstappen", desc: "Muzza, cheddar, bacon y cebolla caramelizada.", img: "img/esp-verstappen.jpg" },
      { id: "vicecity", nombre: "Vice City", desc: "Cheddar, panceta, huevo, pepinos y salsa barbacoa.", img: "img/esp-vicecity.jpg" }
    ]
  },
  {
    id: "lomitos", titulo: "Lomitos", nota: "Todos con papas fritas",
    items: [
      { id: "lcb", nombre: "Cheddar y Bacon", desc: "Lomito con cheddar y bacon.", precio: 18000, img: "img/lomito-cheddar-bacon.jpg" },
      { id: "ljq", nombre: "Jamón y Queso", desc: "Lomito con jamón y queso.", precio: 18000, img: "img/lomito-jyq.jpg" },
      { id: "ltasty", nombre: "Tasty", desc: "Cheddar, lechuga, tomate y salsa tasty.", precio: 18000, img: "img/lomito-tasty.jpg" },
      { id: "lcompleto", nombre: "Completo Especial", desc: "Lechuga, tomate, jamón, queso y huevo.", precio: 18000, img: "img/lomito-completo.jpg" }
    ]
  },
  {
    id: "pizzas", titulo: "Pizzas", nota: "Al molde",
    items: [
      { id: "muzza", nombre: "Muzza", desc: "La clásica de siempre.", precio: 15000, img: "img/pizza-muzza.jpg" },
      { id: "especial", nombre: "Especial", desc: "Muzza, jamón y aceitunas.", precio: 17000, img: "img/pizza-especial.jpg" },
      { id: "napo", nombre: "Napolitana", desc: "Muzza y rodajas de tomate.", precio: 17000, img: "img/pizza-napo.jpg" },
      { id: "fuga", nombre: "Fugazzeta", desc: "Muzza y cebolla.", precio: 17000, img: "img/pizza-fuga.jpg" },
      { id: "jamon", nombre: "Con Jamón", desc: "Muzza y jamón.", precio: 17000, img: "img/pizza-jamon.jpg" }
    ]
  }
];
