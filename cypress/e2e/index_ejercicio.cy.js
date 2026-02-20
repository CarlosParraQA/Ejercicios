import aliviaAcciones from '../acciones/acciones';

describe('Index Ejercicio', () => {
  
  it('Deberia navegar a la pagina de productos', () => {
    cy.visit('https://alivia.la/co');
    aliviaAcciones.clickBotonProductos();
    
    
  });


});
