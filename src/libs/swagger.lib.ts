// archivo src/libs/swagger.lib.ts Swagger Documentation Generation Script
import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'API de El Rincon del Sabor',
    description: 'Documentación automática generada',
    version: '1.0.0'
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http'],
  // Definición de esquemas para tus DTOs (Zod u objetos nativos)
  definitions: {
    CustomerDTO: {
      name: "Jesus Cerdan",
      ecorreo: "jesus.cerdan@example.com",
      phone_number: "+51 978970721"
    }
  }
};

const outputFile = './swagger-output.json';

// swagger-autogen inspecciona TODOS los archivos .ts 
// ene controllers y routes para no perder ninguna etiqueta de comentarios.
const endpointsFiles = [
  './src/index.ts',
  './src/routes/*.ts',
  './src/controllers/*.ts'
];


//const outputFile = 'swagger-output.json';

//const endpointsFiles = ['./src/index.ts'];

// swaggerAutogen()(outputFile, endpointsFiles, doc).then(async () => {
//    await import('../index.js');
// });

// Eliminamos el .then(async () => { await import('../index.js'); })


// Ejecutar el generador
swaggerAutogen()(outputFile, endpointsFiles, doc).then(() => {
  console.log('¡Documentación de Swagger generada exitosamente!');
});
// swaggerAutogen()(outputFile, endpointsFiles, doc);

// fin - archivo src/libs/swagger.lib.ts
