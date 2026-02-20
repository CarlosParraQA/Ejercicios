import aliviaElementos from "../elementos/elementos";

class aliviaAcciones{
  clickBotonProductos(){
    aliviaElementos.obtenerBotonProductos().click({force:true});
    cy.url().should('include', '/co/herramientas');
  }
}


export default new aliviaAcciones();