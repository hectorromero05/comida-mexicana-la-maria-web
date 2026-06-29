export const restaurant = {
  name: "COMIDA MEXICANA LA MARÍA",
  phone: "+52 331 933 9777",
  whatsappNumber: "523319339777",
  address: "Guardia Nacional 2795, El Fortín, 45066 Zapopan, Jal.",
  hours: "Horario de atención",
  rating: "4.4",
  reviews: "0",
  mapsUrl:
    "https://www.google.com/maps/place/COMIDA+MEXICANA+LA+MAR%C3%8DA/@20.62681,-103.4685968,17z/data=!4m6!3m5!1s0x8428ab917ebafbf3:0x52e132edafbcd987!8m2!3d20.6268717!4d-103.4659344!16s%2Fg%2F1pzpwr137?authuser=0&entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D",
  mapEmbed: "https://www.google.com/maps?q=Guardia%20Nacional%202795%2C%20El%20Fort%C3%ADn%2C%2045066%20Zapopan%2C%20Jal.&output=embed",
};

export const whatsappUrl = `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(
  "Hola, quiero información para reservar o hacer un pedido en COMIDA MEXICANA LA MARÍA."
)}`;
